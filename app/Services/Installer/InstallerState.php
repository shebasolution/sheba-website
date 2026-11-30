<?php

namespace App\Services\Installer;

use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class InstallerState
{
    protected static ?string $customLockPath = null;

    protected static ?string $customEnvPath = null;

    protected static ?bool $forcedInstalledForTesting = null;

    /**
     * Override lock and .env paths during isolated testing.
     */
    public static function useCustomPaths(?string $lockPath, ?string $envPath = null): void
    {
        self::$customLockPath = $lockPath;
        self::$customEnvPath = $envPath;
    }

    /**
     * Force installed state for automated testing.
     */
    public static function forceUninstalledForTesting(?bool $uninstalled): void
    {
        self::$forcedInstalledForTesting = $uninstalled === null ? null : ! $uninstalled;
    }

    /**
     * Reset all testing overrides.
     */
    public static function resetTestingOverrides(): void
    {
        self::$customLockPath = null;
        self::$customEnvPath = null;
        self::$forcedInstalledForTesting = null;
    }

    public static function lockFilePath(): string
    {
        return self::$customLockPath ?? storage_path('app/installed.lock');
    }

    public static function envFilePath(): string
    {
        return self::$customEnvPath ?? base_path('.env');
    }

    public static function tempKeyPath(): string
    {
        return storage_path('framework/installer.key');
    }

    public static function lockGuardPath(): string
    {
        return storage_path('framework/installer.mutex.lock');
    }

    public static function checkpointPath(): string
    {
        return storage_path('framework/installer.state.json');
    }

    /**
     * Determine if Sheba Solutions has completed installation.
     */
    public static function isInstalled(): bool
    {
        if (self::$forcedInstalledForTesting !== null) {
            return self::$forcedInstalledForTesting;
        }

        // Default non-installer PHPUnit feature/unit tests run against migrated test DB
        if (app()->runningUnitTests() && self::$customLockPath === null) {
            return true;
        }

        $lockPath = self::lockFilePath();
        if (! File::exists($lockPath)) {
            return false;
        }

        $envPath = self::envFilePath();
        if (! File::exists($envPath)) {
            return false;
        }

        $envContent = @file_get_contents($envPath);
        if (! $envContent || ! preg_match('/^APP_KEY=\s*(base64:.+|.{16,})$/m', $envContent)) {
            return false;
        }

        $raw = @file_get_contents($lockPath);
        if (! $raw) {
            return false;
        }

        $decoded = json_decode($raw, true);

        return is_array($decoded) && ! empty($decoded['installed_at']) && ! empty($decoded['token']);
    }

    /**
     * Get or create a temporary installer encryption key when .env has no APP_KEY yet.
     */
    public static function ensureRuntimeInstallerKey(): string
    {
        $current = config('app.key');
        if (is_string($current) && $current !== '') {
            return $current;
        }

        $keyPath = self::tempKeyPath();
        if (File::exists($keyPath)) {
            $saved = trim((string) @file_get_contents($keyPath));
            if ($saved !== '') {
                return $saved;
            }
        }

        $generated = 'base64:'.base64_encode(random_bytes(32));

        try {
            File::ensureDirectoryExists(dirname($keyPath), 0755, true);
            @file_put_contents($keyPath, $generated, LOCK_EX);
        } catch (\Throwable) {
            // Fall back to process-only key if storage is not yet writable (Step 2 will catch/report)
        }

        return $generated;
    }

    /**
     * Write the permanent installation lock file outside public/.
     */
    public static function writeLockFile(array $metadata = []): void
    {
        $lockPath = self::lockFilePath();
        File::ensureDirectoryExists(dirname($lockPath), 0755, true);

        $payload = array_merge([
            'application' => 'Sheba Solutions',
            'installed_at' => now()->toIso8601String(),
            'php_version' => PHP_VERSION,
            'laravel_version' => app()->version(),
            'token' => hash('sha256', Str::random(64).microtime(true)),
        ], $metadata);

        $written = @file_put_contents(
            $lockPath,
            json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES).PHP_EOL,
            LOCK_EX
        );

        if ($written === false) {
            throw new \RuntimeException('Unable to write installation lock file at '.$lockPath);
        }

        @chmod($lockPath, 0640);
    }

    /**
     * Persist non-sensitive checkpoint metadata to support safe resume after interruption.
     */
    public static function writeCheckpoint(string $stage, array $meta = []): void
    {
        $path = self::checkpointPath();
        File::ensureDirectoryExists(dirname($path), 0755, true);

        $data = [
            'stage' => $stage,
            'updated_at' => now()->toIso8601String(),
            'meta' => $meta,
        ];

        @file_put_contents($path, json_encode($data, JSON_PRETTY_PRINT), LOCK_EX);
    }

    public static function readCheckpoint(): ?array
    {
        $path = self::checkpointPath();
        if (! File::exists($path)) {
            return null;
        }

        $decoded = json_decode((string) @file_get_contents($path), true);

        return is_array($decoded) ? $decoded : null;
    }

    public static function cleanupTemporaryInstallerFiles(): void
    {
        foreach ([self::tempKeyPath(), self::checkpointPath()] as $tempFile) {
            if (File::exists($tempFile)) {
                @File::delete($tempFile);
            }
        }
    }
}

