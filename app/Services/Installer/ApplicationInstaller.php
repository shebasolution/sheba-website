<?php

namespace App\Services\Installer;

use App\Models\User;
use Database\Seeders\EssentialSystemSeeder;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use RuntimeException;
use Spatie\Permission\Models\Role;
use Throwable;

class ApplicationInstaller
{
    public function __construct(
        protected DatabaseConnectionTester $dbTester,
        protected EnvironmentFileGenerator $envGenerator,
    ) {}

    /**
     * Execute full idempotent application installation under an exclusive file mutex.
     */
    public function install(array $dbConfig, array $appConfig, array $adminConfig, bool $skipConfigWrite = false): array
    {
        if (InstallerState::isInstalled()) {
            throw new RuntimeException('Sheba Solutions is already installed.');
        }

        $mutexPath = InstallerState::lockGuardPath();
        File::ensureDirectoryExists(dirname($mutexPath), 0755, true);
        $lockHandle = @fopen($mutexPath, 'c+');
        if (! $lockHandle || ! @flock($lockHandle, LOCK_EX | LOCK_NB)) {
            if ($lockHandle) {
                fclose($lockHandle);
            }
            throw new RuntimeException('Another installation process is currently running. Please wait and try again.');
        }

        $steps = [];

        try {
            // Step 1: Ensure required directories & permissions
            $this->ensureDirectories();
            $steps[] = ['step' => 'directories', 'label' => 'Verified storage, cache, and upload directories', 'status' => 'completed'];

            // Step 2: Check database connectivity & safeguard against overwriting populated DB
            $dbCheck = $this->dbTester->test($dbConfig);
            if (! $dbCheck['ok']) {
                throw new RuntimeException($dbCheck['message']);
            }
            if ($dbCheck['has_existing_data']) {
                throw new RuntimeException('Target database already contains live Sheba Solutions data. Please configure a fresh empty database.');
            }
            InstallerState::writeCheckpoint('database_verified', ['driver' => $dbConfig['connection'] ?? 'mysql']);
            $steps[] = ['step' => 'database_check', 'label' => 'Verified fresh database connection', 'status' => 'completed'];

            // Step 3: Generate APP_KEY & write .env (unless explicitly skipped in isolated sqlite test harness)
            $appKey = $this->envGenerator->generateAppKey();
            if (! $skipConfigWrite) {
                $this->envGenerator->write([
                    'app_key' => $appKey,
                    'app_name' => $appConfig['app_name'],
                    'app_url' => $appConfig['app_url'],
                    'app_env' => $appConfig['app_env'] ?? 'production',
                    'app_debug' => false, // Always disabled in fresh production installs
                    'app_timezone' => $appConfig['app_timezone'] ?? 'UTC',
                    'app_locale' => $appConfig['app_locale'] ?? 'en',
                    'db_connection' => $dbConfig['connection'] ?? 'mysql',
                    'db_host' => $dbConfig['host'] ?? 'localhost',
                    'db_port' => $dbConfig['port'] ?? 3306,
                    'db_database' => $dbConfig['database'],
                    'db_username' => $dbConfig['username'] ?? '',
                    'db_password' => $dbConfig['password'] ?? '',
                    'admin_email' => $adminConfig['email'],
                ]);
            }

            // Apply runtime config immediately for current PHP process
            $this->applyRuntimeConfiguration($appKey, $dbConfig, $appConfig);
            InstallerState::writeCheckpoint('env_configured');
            $steps[] = ['step' => 'env_written', 'label' => 'Generated production .env and secure APP_KEY', 'status' => 'completed'];

            // Step 4: Run migrations cleanly (never migrate:fresh, never drop tables)
            Artisan::call('migrate', ['--force' => true]);
            InstallerState::writeCheckpoint('migrated');
            $steps[] = ['step' => 'migrations', 'label' => 'Executed Laravel database migrations safely', 'status' => 'completed'];

            // Step 5: Run essential system seeders (roles, defaults, system pages, products/services)
            Artisan::call('db:seed', ['--class' => EssentialSystemSeeder::class, '--force' => true]);
            InstallerState::writeCheckpoint('seeded');
            $steps[] = ['step' => 'seeders', 'label' => 'Seeded essential roles, configuration, pages, and offerings', 'status' => 'completed'];

            // Step 6: Create initial Super Administrator (idempotent, never overwrites existing user)
            $adminUser = $this->createSuperAdministrator($adminConfig);
            InstallerState::writeCheckpoint('admin_created', ['admin_id' => $adminUser->id]);
            $steps[] = ['step' => 'admin_user', 'label' => 'Created Super Administrator account', 'status' => 'completed'];

            // Step 7: Create public/storage symlink if missing and supported
            $symlinkMessage = $this->ensureStorageSymlink();
            $steps[] = ['step' => 'storage_link', 'label' => $symlinkMessage, 'status' => 'completed'];

            // Step 8: Clear stale bootstrap caches
            Artisan::call('optimize:clear');
            $steps[] = ['step' => 'cache_clear', 'label' => 'Refreshed framework configuration and route caches', 'status' => 'completed'];

            // Step 9: Verify final database bootability & user presence
            DB::connection()->getPdo();
            if (! Schema::hasTable('users') || User::count() < 1) {
                throw new RuntimeException('Post-install database verification failed: users table or admin record missing.');
            }
            $steps[] = ['step' => 'verification', 'label' => 'Verified application bootability and database readiness', 'status' => 'completed'];

            // Step 10: Write installation lock & clean temporary files
            InstallerState::writeLockFile([
                'app_name' => $appConfig['app_name'],
                'app_url' => rtrim((string) $appConfig['app_url'], '/'),
                'admin_email' => $adminUser->email,
            ]);
            InstallerState::cleanupTemporaryInstallerFiles();
            $steps[] = ['step' => 'lock_written', 'label' => 'Locked installer against re-execution', 'status' => 'completed'];

            return [
                'ok' => true,
                'steps' => $steps,
                'app_url' => rtrim((string) $appConfig['app_url'], '/'),
                'admin_email' => $adminUser->email,
            ];
        } catch (Throwable $e) {
            // Log error cleanly WITHOUT credentials or passwords
            Log::error('Sheba installation failed', [
                'message' => $e->getMessage(),
                'stage' => InstallerState::readCheckpoint()['stage'] ?? 'unknown',
            ]);

            throw new RuntimeException($e->getMessage(), (int) $e->getCode(), $e);
        } finally {
            @flock($lockHandle, LOCK_UN);
            @fclose($lockHandle);
        }
    }

    protected function ensureDirectories(): void
    {
        $dirs = [
            storage_path('app/public'),
            storage_path('framework/cache/data'),
            storage_path('framework/sessions'),
            storage_path('framework/views'),
            storage_path('logs'),
            base_path('bootstrap/cache'),
            public_path('uploads'),
        ];

        foreach ($dirs as $dir) {
            if (! File::exists($dir)) {
                File::makeDirectory($dir, 0755, true);
            }
        }
    }

    protected function applyRuntimeConfiguration(string $appKey, array $dbConfig, array $appConfig): void
    {
        $driver = $dbConfig['connection'] ?? 'mysql';

        config([
            'app.name' => $appConfig['app_name'],
            'app.key' => $appKey,
            'app.url' => rtrim((string) $appConfig['app_url'], '/'),
            'app.env' => $appConfig['app_env'] ?? 'production',
            'app.debug' => false,
            'app.timezone' => $appConfig['app_timezone'] ?? 'UTC',
            'app.locale' => $appConfig['app_locale'] ?? 'en',
            'database.default' => $driver,
        ]);

        if ($driver === 'mysql') {
            config([
                'database.connections.mysql.host' => $dbConfig['host'] ?? 'localhost',
                'database.connections.mysql.port' => (string) ($dbConfig['port'] ?? 3306),
                'database.connections.mysql.database' => $dbConfig['database'],
                'database.connections.mysql.username' => $dbConfig['username'] ?? '',
                'database.connections.mysql.password' => $dbConfig['password'] ?? '',
            ]);
        } elseif ($driver === 'sqlite') {
            config([
                'database.connections.sqlite.database' => $dbConfig['database'],
            ]);
        }

        DB::purge($driver);
        DB::reconnect($driver);
    }

    protected function createSuperAdministrator(array $adminConfig): User
    {
        Role::firstOrCreate(['name' => 'super_admin', 'guard_name' => 'web']);

        $existingByEmail = User::where('email', $adminConfig['email'])->first();
        if ($existingByEmail) {
            if (! $existingByEmail->hasRole('super_admin')) {
                $existingByEmail->assignRole('super_admin');
            }

            return $existingByEmail;
        }

        if (User::where('role', 'super_admin')->exists()) {
            throw new RuntimeException('A super administrator account already exists in the database.');
        }

        $user = User::create([
            'name' => $adminConfig['name'],
            'email' => $adminConfig['email'],
            'password' => Hash::make($adminConfig['password']),
            'role' => 'super_admin',
            'email_verified_at' => now(),
        ]);

        $user->assignRole('super_admin');

        return $user;
    }

    protected function ensureStorageSymlink(): string
    {
        $linkPath = public_path('storage');
        if (file_exists($linkPath) || is_link($linkPath)) {
            return 'Verified public/storage link already present';
        }

        if (! function_exists('symlink')) {
            return 'Skipped public/storage symlink (symlink() disabled on server; uploads/ fallback active)';
        }

        try {
            Artisan::call('storage:link');

            return 'Created public/storage symbolic link';
        } catch (Throwable) {
            return 'Skipped public/storage symlink (unsupported on host; uploads/ directory active)';
        }
    }
}

