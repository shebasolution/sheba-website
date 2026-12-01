<?php

namespace Tests\Feature;

use App\Models\Lead;
use App\Models\Product;
use App\Models\Service;
use App\Models\User;
use App\Services\Installer\ApplicationInstaller;
use App\Services\Installer\DatabaseConnectionTester;
use App\Services\Installer\EnvironmentFileGenerator;
use App\Services\Installer\InstallerState;
use App\Services\Installer\SystemRequirementsChecker;
use Dotenv\Dotenv;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use PDO;
use RuntimeException;

class InstallerTest extends BaseTestCase
{
    protected string $tempDir;

    protected string $tempLockPath;

    protected string $tempEnvPath;

    protected string $tempSqlitePath;

    protected function setUp(): void
    {
        parent::setUp();

        $this->tempDir = storage_path('framework/testing/installer_'.uniqid());
        File::makeDirectory($this->tempDir, 0755, true);

        $this->tempLockPath = $this->tempDir.'/installed.lock';
        $this->tempEnvPath = $this->tempDir.'/.env';
        $this->tempSqlitePath = $this->tempDir.'/fresh_app.sqlite';
        touch($this->tempSqlitePath);
    }

    protected function tearDown(): void
    {
        InstallerState::resetTestingOverrides();
        InstallerState::cleanupTemporaryInstallerFiles();

        Config::set('database.default', 'sqlite');
        Config::set('database.connections.sqlite.database', ':memory:');
        DB::purge('sqlite');

        $dirToRemove = $this->tempDir;
        parent::tearDown();

        if (File::isDirectory($dirToRemove)) {
            File::deleteDirectory($dirToRemove);
        }
    }

    public function test_uninstalled_state_redirects_web_and_blocks_api(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);
        InstallerState::forceUninstalledForTesting(true);

        $this->get('/')->assertRedirect('/install');
        $this->getJson('/api/chat/session/fake')->assertStatus(503);

        // Installer pages render cleanly without DB
        $this->get('/install')
            ->assertStatus(200)
            ->assertInertia(fn ($page) => $page->component('Installer/Welcome'));

        $this->get('/install/requirements')
            ->assertStatus(200)
            ->assertInertia(fn ($page) => $page->component('Installer/Requirements'));
    }

    public function test_requirements_checker_blocks_bad_php_version_missing_extensions_and_unwritable_paths(): void
    {
        $checker = new SystemRequirementsChecker;
        $request = Request::create('/install/requirements', 'GET');

        // 1. Outdated PHP version (< 8.2)
        $phpFail = $checker->check($request, ['php_version' => '8.0.28']);
        $this->assertFalse($phpFail['can_proceed']);
        $phpItem = collect($phpFail['items'])->firstWhere('key', 'php_version');
        $this->assertSame('failed', $phpItem['status']);
        $this->assertStringContainsString('MultiPHP Manager', $phpItem['help']);

        // 2. Missing mandatory extensions
        $extFail = $checker->check($request, ['extensions' => ['json', 'mbstring']]);
        $this->assertFalse($extFail['can_proceed']);
        $pdoItem = collect($extFail['items'])->firstWhere('key', 'ext_pdo_mysql');
        $this->assertSame('failed', $pdoItem['status']);

        // 3. Unwritable directories and .env target
        $permFail = $checker->check($request, [
            'writable_paths' => ['storage' => $this->tempDir.'/does_not_exist/nested'],
            'env_writable' => false,
        ]);
        $this->assertFalse($permFail['can_proceed']);
        $this->assertSame('failed', collect($permFail['items'])->firstWhere('key', 'perm_env')['status']);
    }

    public function test_database_connection_tester_handles_failures_and_existing_data_check(): void
    {
        $tester = new DatabaseConnectionTester;

        // Invalid MySQL connection fails cleanly without throwing unhandled errors
        $badResult = $tester->test([
            'connection' => 'mysql',
            'host' => '127.0.0.1',
            'port' => 3399,
            'database' => 'nonexistent_db',
            'username' => 'bad_user',
            'password' => 'secret_pass_not_logged',
        ]);
        $this->assertFalse($badResult['ok']);
        $this->assertStringNotContainsString('secret_pass_not_logged', $badResult['message']);

        // Existing populated DB check on isolated sqlite file
        $pdo = new PDO("sqlite:{$this->tempSqlitePath}");
        $pdo->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT);');
        $pdo->exec("INSERT INTO users (email) VALUES ('existing@shebasolution.com');");

        $existingCheck = $tester->test([
            'connection' => 'sqlite',
            'database' => $this->tempSqlitePath,
        ]);
        $this->assertTrue($existingCheck['ok']);
        $this->assertTrue($existingCheck['has_existing_data']);
    }

    public function test_env_generator_escapes_special_characters_and_enforces_production_defaults(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);
        InstallerState::forceUninstalledForTesting(true);

        $generator = new EnvironmentFileGenerator;
        $cpanelPassword = 'Cp#Pass$2026!"\\ Special';

        $writtenKey = $generator->write([
            'app_name' => 'Sheba Enterprise Hub',
            'app_url' => 'https://client-portal.et/',
            'app_env' => 'production',
            'app_debug' => true, // Must still force false in production
            'app_timezone' => 'Africa/Addis_Ababa',
            'app_locale' => 'en',
            'db_connection' => 'mysql',
            'db_host' => 'localhost',
            'db_port' => 3306,
            'db_database' => 'cpuser_shebadb',
            'db_username' => 'cpuser_adminuser',
            'db_password' => $cpanelPassword,
            'admin_email' => 'owner@client-portal.et',
        ]);

        $this->assertStringStartsWith('base64:', $writtenKey);
        $this->assertFileExists($this->tempEnvPath);

        $parsed = Dotenv::parse(file_get_contents($this->tempEnvPath));
        $this->assertSame('production', $parsed['APP_ENV']);
        $this->assertSame('false', $parsed['APP_DEBUG']);
        $this->assertSame('cpuser_shebadb', $parsed['DB_DATABASE']);
        $this->assertSame('cpuser_adminuser', $parsed['DB_USERNAME']);
        $this->assertSame($cpanelPassword, $parsed['DB_PASSWORD']);
        $this->assertSame('Africa/Addis_Ababa', $parsed['APP_TIMEZONE']);
    }

    public function test_fresh_installation_end_to_end_locks_installer_and_allows_admin_login(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);

        $this->assertFalse(InstallerState::isInstalled());

        $installer = app(ApplicationInstaller::class);
        $result = $installer->install(
            dbConfig: [
                'connection' => 'sqlite',
                'database' => $this->tempSqlitePath,
            ],
            appConfig: [
                'app_name' => 'Sheba Fresh Install',
                'app_url' => 'https://fresh.shebasolution.com',
                'app_env' => 'production',
                'app_timezone' => 'Africa/Addis_Ababa',
                'app_locale' => 'en',
            ],
            adminConfig: [
                'name' => 'Selamawit Bekele',
                'email' => 'selamawit@shebasolution.com',
                'password' => 'StrongPass#2026!',
            ]
        );

        $this->assertTrue($result['ok']);
        $this->assertFileExists($this->tempEnvPath);
        $this->assertFileExists($this->tempLockPath);
        $this->assertTrue(InstallerState::isInstalled());

        // Essential system records exist, demo leads / default demo password users do NOT
        $this->assertTrue(Service::count() >= 6);
        $this->assertTrue(Product::count() >= 7);
        $this->assertSame(0, Lead::count());
        $this->assertDatabaseMissing('users', ['email' => 'admin@shebasolution.com']);

        $admin = User::where('email', 'selamawit@shebasolution.com')->first();
        $this->assertNotNull($admin);
        $this->assertTrue($admin->hasRole('super_admin'));

        // Re-running installer via code or web is blocked cleanly
        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('already installed');
        $installer->install(
            ['connection' => 'sqlite', 'database' => $this->tempSqlitePath],
            ['app_name' => 'Hack', 'app_url' => 'https://evil.test'],
            ['name' => 'Dup', 'email' => 'dup@evil.test', 'password' => 'StrongPass#2026!']
        );
    }

    public function test_installer_endpoints_are_blocked_once_installed_and_new_admin_can_login(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);

        // Run clean fresh install
        app(ApplicationInstaller::class)->install(
            ['connection' => 'sqlite', 'database' => $this->tempSqlitePath],
            ['app_name' => 'Sheba Fresh Site', 'app_url' => 'http://localhost', 'app_env' => 'production', 'app_timezone' => 'UTC', 'app_locale' => 'en'],
            ['name' => 'Fresh Admin', 'email' => 'freshadmin@example.com', 'password' => 'AdminPass#2026!']
        );

        // Revisiting /install after completion displays locked message with 403
        $this->get('/install')
            ->assertStatus(403)
            ->assertInertia(fn ($page) => $page
                ->component('Installer/AlreadyInstalled')
                ->where('message', 'Sheba Solutions is already installed.')
            );

        $this->postJson('/install/execute')->assertStatus(403);

        // Verify newly created administrator can sign in via Admin login route
        $loginResponse = $this->post('/admin/login', [
            'email' => 'freshadmin@example.com',
            'password' => 'AdminPass#2026!',
        ]);
        $loginResponse->assertRedirect('/admin/dashboard');
        $this->assertAuthenticated();
    }

    public function test_interrupted_fresh_installation_can_safely_resume_without_duplicating_records(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);

        // Simulate partial interrupted run: migrations ran, checkpoint written, zero users created
        Config::set('database.default', 'sqlite');
        Config::set('database.connections.sqlite.database', $this->tempSqlitePath);
        DB::purge('sqlite');
        Artisan::call('migrate', ['--force' => true]);
        InstallerState::writeCheckpoint('migrated');

        $check = app(DatabaseConnectionTester::class)->test([
            'connection' => 'sqlite',
            'database' => $this->tempSqlitePath,
        ]);

        $this->assertTrue($check['ok']);
        $this->assertTrue($check['resumable']);
        $this->assertFalse($check['has_existing_data']);

        // Resuming fresh install completes without duplicate user/service errors
        $result = app(ApplicationInstaller::class)->install(
            ['connection' => 'sqlite', 'database' => $this->tempSqlitePath],
            ['app_name' => 'Resumed Site', 'app_url' => 'http://localhost', 'app_env' => 'production', 'app_timezone' => 'UTC', 'app_locale' => 'en'],
            ['name' => 'Resumed Admin', 'email' => 'resumed@example.com', 'password' => 'Resumed#2026!']
        );

        $this->assertTrue($result['ok']);
        $this->assertSame(1, User::where('email', 'resumed@example.com')->count());
    }

    public function test_htaccess_rules_protect_sensitive_files_and_private_directories(): void
    {
        $rootHtaccess = file_get_contents(base_path('.htaccess'));
        $publicHtaccess = file_get_contents(public_path('.htaccess'));

        $this->assertStringContainsString('Require all denied', $rootHtaccess);
        $this->assertStringContainsString('env|lock|log|sql', $rootHtaccess);
        $this->assertStringContainsString('storage|tests|vendor', $rootHtaccess);

        $this->assertStringContainsString('Require all denied', $publicHtaccess);
        $this->assertStringContainsString('env|lock|log|sql', $publicHtaccess);
    }

    public function test_installer_http_wizard_validates_steps_and_never_exposes_passwords(): void
    {
        InstallerState::useCustomPaths($this->tempLockPath, $this->tempEnvPath);

        // Step 4/5/6 cannot be accessed out of order before database step
        $this->get('/install/application')->assertRedirect('/install/database');
        $this->get('/install/admin')->assertRedirect('/install/database');
        $this->get('/install/execute')->assertRedirect('/install/database');

        // Step 3 database test validates fields cleanly
        $this->postJson('/install/database/test', [
            'host' => '127.0.0.1',
            'port' => 3399,
            'database' => 'missing_cpanel_db',
            'username' => 'cp_user',
            'password' => 'TopSecretDbPass#99',
        ])->assertStatus(422)
            ->assertDontSee('TopSecretDbPass#99');

        // Manually seed DB step into session as verified so Steps 4 -> 5 -> 6 HTTP forms can be tested
        $responseApp = $this->withSession([
            'installer.database' => [
                'connection' => 'sqlite',
                'host' => 'localhost',
                'port' => 3306,
                'database' => $this->tempSqlitePath,
                'username' => 'cpuser_admin',
                'password' => 'DbPass#123',
            ],
        ])->post('/install/application', [
            'app_name' => 'Sheba HTTP Test',
            'app_url' => 'https://example.test',
            'app_env' => 'production',
            'app_timezone' => 'Africa/Addis_Ababa',
            'app_locale' => 'en',
            'app_debug' => true, // Must be sanitized to false in production
        ]);
        $responseApp->assertRedirect('/install/admin');
        $this->assertFalse(session('installer.application.app_debug'));

        // Weak password rejected on Step 5
        $this->post('/install/admin', [
            'name' => 'Admin User',
            'email' => 'admin@example.test',
            'password' => 'weak',
            'password_confirmation' => 'weak',
        ])->assertSessionHasErrors('password');

        // Strong password accepted and advances to Step 6 review without exposing password
        $this->post('/install/admin', [
            'name' => 'Admin User',
            'email' => 'admin@example.test',
            'password' => 'StrongAdmin#2026!',
            'password_confirmation' => 'StrongAdmin#2026!',
        ])->assertRedirect('/install/execute');

        $this->get('/install/execute')
            ->assertStatus(200)
            ->assertDontSee('StrongAdmin#2026!')
            ->assertDontSee('DbPass#123');
    }
}
