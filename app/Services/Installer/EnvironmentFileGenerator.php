<?php

namespace App\Services\Installer;

use Dotenv\Dotenv;
use Illuminate\Support\Facades\File;
use RuntimeException;

class EnvironmentFileGenerator
{
    /**
     * Generate a cryptographically secure Laravel APP_KEY.
     */
    public function generateAppKey(): string
    {
        return 'base64:'.base64_encode(random_bytes(32));
    }

    /**
     * Build and validate the production .env file contents without exposing secrets in logs.
     */
    public function buildContent(array $data): string
    {
        $appKey = $data['app_key'] ?? $this->generateAppKey();
        $appEnv = ($data['app_env'] ?? 'production') === 'staging' ? 'staging' : 'production';
        // Never allow debug mode automatically in production
        $appDebug = ($appEnv !== 'production' && ! empty($data['app_debug'])) ? 'true' : 'false';

        $dbConnection = $data['db_connection'] ?? 'mysql';
        $dbHost = $data['db_host'] ?? 'localhost';
        $dbPort = (string) ($data['db_port'] ?? '3306');
        $dbDatabase = $data['db_database'] ?? '';
        $dbUsername = $data['db_username'] ?? '';
        $dbPassword = $data['db_password'] ?? '';

        $sessionDriver = $dbConnection === 'sqlite' && $dbDatabase === ':memory:' ? 'array' : 'database';
        $cacheStore = $dbConnection === 'sqlite' && $dbDatabase === ':memory:' ? 'array' : 'database';

        $lines = [
            'APP_NAME='.$this->formatValue((string) ($data['app_name'] ?? 'Sheba Solutions')),
            'APP_ENV='.$this->formatValue($appEnv),
            'APP_KEY='.$this->formatValue($appKey),
            'APP_DEBUG='.$appDebug,
            'APP_URL='.$this->formatValue(rtrim((string) ($data['app_url'] ?? 'https://localhost'), '/')),
            'APP_TIMEZONE='.$this->formatValue((string) ($data['app_timezone'] ?? 'UTC')),
            '',
            'APP_LOCALE='.$this->formatValue((string) ($data['app_locale'] ?? 'en')),
            'APP_FALLBACK_LOCALE=en',
            'APP_FAKER_LOCALE=en_US',
            '',
            'APP_MAINTENANCE_DRIVER=file',
            'BCRYPT_ROUNDS=12',
            '',
            'LOG_CHANNEL=stack',
            'LOG_STACK=single',
            'LOG_DEPRECATIONS_CHANNEL=null',
            'LOG_LEVEL=warning',
            '',
            'DB_CONNECTION='.$this->formatValue($dbConnection),
            'DB_HOST='.$this->formatValue((string) $dbHost),
            'DB_PORT='.$this->formatValue($dbPort),
            'DB_DATABASE='.$this->formatValue((string) $dbDatabase),
            'DB_USERNAME='.$this->formatValue((string) $dbUsername),
            'DB_PASSWORD='.$this->formatValue((string) $dbPassword),
            '',
            'SESSION_DRIVER='.$sessionDriver,
            'SESSION_LIFETIME=120',
            'SESSION_ENCRYPT=false',
            'SESSION_PATH=/',
            'SESSION_DOMAIN=null',
            '',
            'BROADCAST_CONNECTION=log',
            'FILESYSTEM_DISK=local',
            'QUEUE_CONNECTION=database',
            '',
            'CACHE_STORE='.$cacheStore,
            '',
            'MAIL_MAILER=log',
            'MAIL_FROM_ADDRESS='.$this->formatValue((string) ($data['admin_email'] ?? 'contact@shebasolution.com')),
            'MAIL_FROM_NAME="${APP_NAME}"',
            '',
            'VITE_APP_NAME="${APP_NAME}"',
            '',
            '# Sheba Solutions Integrations (Optional)',
            'AI_PROVIDER=local_rag',
            'CLAUDE_API_KEY=',
            'OPENAI_API_KEY=',
            'WHATSAPP_NUMBER="+251911000000"',
            'CONTACT_EMAIL='.$this->formatValue((string) ($data['admin_email'] ?? 'contact@shebasolution.com')),
            'COMPANY_PHONE="+251911000000"',
            '',
        ];

        $content = implode(PHP_EOL, $lines);

        // Validate generated .env syntax using vlucas/phpdotenv before writing to disk
        $parsed = Dotenv::parse($content);
        if (empty($parsed['APP_KEY']) || empty($parsed['DB_DATABASE'])) {
            throw new RuntimeException('Generated .env failed validation.');
        }

        return $content;
    }

    /**
     * Safely write .env file to disk with restrictive permissions.
     */
    public function write(array $data, bool $allowBackupOverwrite = true): string
    {
        if (InstallerState::isInstalled()) {
            throw new RuntimeException('Refusing to overwrite .env on an already installed application.');
        }

        $envPath = InstallerState::envFilePath();
        $appKey = $data['app_key'] ?? $this->generateAppKey();
        $data['app_key'] = $appKey;
        $content = $this->buildContent($data);

        if (File::exists($envPath) && $allowBackupOverwrite) {
            $backupPath = dirname($envPath).'/.env.preinstall.'.date('YmdHis').'.bak';
            @File::copy($envPath, $backupPath);
        }

        $written = @file_put_contents($envPath, $content, LOCK_EX);
        if ($written === false) {
            throw new RuntimeException('Failed to write .env file at '.$envPath);
        }

        @chmod($envPath, 0640);

        return $appKey;
    }

    /**
     * Properly quote and escape values (especially passwords containing #, $, quotes, spaces, \).
     */
    protected function formatValue(string $value): string
    {
        if ($value === '') {
            return '';
        }

        if (preg_match('/^[a-zA-Z0-9_\-\.:\/]+$/', $value)) {
            return $value;
        }

        $escaped = str_replace(
            ['\\', '"', '$', "\n", "\r"],
            ['\\\\', '\\"', '\\$', '\\n', '\\r'],
            $value
        );

        return "\"{$escaped}\"";
    }
}
