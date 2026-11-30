<?php

namespace App\Services\Installer;

use PDO;
use Throwable;

class DatabaseConnectionTester
{
    /**
     * Test connectivity to the provided database credentials without mutating schema
     * and check whether the target database already holds live application data.
     */
    public function test(array $config): array
    {
        $driver = $config['connection'] ?? 'mysql';

        try {
            $pdo = $this->createPdo($driver, $config);
            $tables = $this->listTables($pdo, $driver);
            $hasUsersTable = in_array('users', $tables, true);
            $hasMigrationsTable = in_array('migrations', $tables, true);

            $existingUserCount = 0;
            if ($hasUsersTable) {
                $existingUserCount = (int) $pdo->query('SELECT COUNT(*) FROM `users`')->fetchColumn();
            }

            $checkpoint = InstallerState::readCheckpoint();
            $resumableFreshInstall = $checkpoint !== null && $existingUserCount === 0;

            $hasExistingData = ($existingUserCount > 0)
                || ($hasMigrationsTable && ! $resumableFreshInstall && count($tables) > 2);

            return [
                'ok' => true,
                'has_existing_data' => $hasExistingData,
                'table_count' => count($tables),
                'resumable' => $resumableFreshInstall,
                'message' => $hasExistingData
                    ? 'Connected, but this database already contains existing Sheba Solutions data. Use a fresh empty database for installation.'
                    : ($resumableFreshInstall
                        ? 'Connected successfully. An interrupted fresh installation can be safely resumed.'
                        : 'Database connection verified successfully and ready for installation.'),
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'has_existing_data' => false,
                'table_count' => 0,
                'resumable' => false,
                'message' => $this->friendlyErrorMessage($e),
            ];
        }
    }

    public function createPdo(string $driver, array $config): PDO
    {
        if ($driver === 'sqlite') {
            $database = (string) ($config['database'] ?? ':memory:');

            return new PDO("sqlite:{$database}", null, null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            ]);
        }

        $host = (string) ($config['host'] ?? 'localhost');
        $port = (int) ($config['port'] ?? 3306);
        $database = (string) ($config['database'] ?? '');
        $username = (string) ($config['username'] ?? '');
        $password = (string) ($config['password'] ?? '');

        $dsn = "mysql:host={$host};port={$port};dbname={$database};charset=utf8mb4";

        return new PDO($dsn, $username, $password, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_TIMEOUT => 5,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }

    protected function listTables(PDO $pdo, string $driver): array
    {
        if ($driver === 'sqlite') {
            $stmt = $pdo->query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'");

            return $stmt ? $stmt->fetchAll(PDO::FETCH_COLUMN) : [];
        }

        $stmt = $pdo->query('SHOW TABLES');

        return $stmt ? $stmt->fetchAll(PDO::FETCH_COLUMN) : [];
    }

    protected function friendlyErrorMessage(Throwable $e): string
    {
        $msg = $e->getMessage();

        if (str_contains($msg, '1045') || str_contains($msg, 'Access denied')) {
            return 'Database authentication failed (Access Denied). Check the cPanel database username, user privileges, and password.';
        }
        if (str_contains($msg, '1049') || str_contains($msg, 'Unknown database')) {
            return 'Target database does not exist. Create it in cPanel -> MySQL Databases first (including the cPanel prefix).';
        }
        if (str_contains($msg, '2002') || str_contains($msg, 'Connection refused') || str_contains($msg, 'getaddrinfo')) {
            return 'Unable to reach the database host/port. On cPanel shared hosting, host is usually "localhost" and port is 3306.';
        }

        return 'Database connection failed: '.$msg;
    }
}

