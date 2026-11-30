<?php

namespace App\Services\Installer;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class SystemRequirementsChecker
{
    /**
     * Inspect server PHP version, extensions, directories, dependencies, and environment limits.
     */
    public function check(Request $request, array $overrides = []): array
    {
        $composer = $this->readComposerMetadata();
        $requiredPhpVersion = $this->extractMinPhpVersion($composer['require']['php'] ?? '^8.2');

        $currentPhpVersion = $overrides['php_version'] ?? PHP_VERSION;
        $loadedExtensions = $overrides['extensions'] ?? null;
        $hasExtension = fn (string $ext): bool => is_array($loadedExtensions)
            ? in_array(strtolower($ext), array_map('strtolower', $loadedExtensions), true)
            : extension_loaded($ext);

        $items = [];

        // 1. PHP Version Check (derived from composer.json)
        $phpPassed = version_compare($currentPhpVersion, $requiredPhpVersion, '>=');
        $items[] = [
            'key' => 'php_version',
            'category' => 'PHP Runtime',
            'label' => "PHP >= {$requiredPhpVersion} (Required by composer.json: ".($composer['require']['php'] ?? '^8.2').')',
            'current' => $currentPhpVersion,
            'mandatory' => true,
            'status' => $phpPassed ? 'passed' : 'failed',
            'help' => $phpPassed
                ? 'Compatible PHP version detected.'
                : "Open cPanel -> MultiPHP Manager, select this domain, and switch PHP to {$requiredPhpVersion} or 8.3.",
        ];

        // 2. Mandatory PHP Extensions
        $mandatoryExtensions = [
            'openssl' => 'Required for encryption, HTTPS requests, and APP_KEY generation.',
            'pdo' => 'Required by Laravel database abstraction layer.',
            'pdo_mysql' => 'Required for cPanel MySQL/MariaDB database connections.',
            'mbstring' => 'Required for multibyte UTF-8 strings and Amharic localization.',
            'tokenizer' => 'Required by Laravel route/Blade compilation.',
            'xml' => 'Required by PHPUnit, Sitemap XML, and DOM handling.',
            'ctype' => 'Required for character classification across Symfony/Laravel.',
            'json' => 'Required for Inertia payloads, configuration, and AI API JSON.',
            'bcmath' => 'Required by Two-Factor QR code and high-precision math dependencies.',
            'fileinfo' => 'Required to validate uploaded logos and product images securely.',
            'curl' => 'Required for outbound Claude/OpenAI HTTP calls.',
            'session' => 'Required for admin authentication and CSRF protection.',
        ];

        foreach ($mandatoryExtensions as $ext => $reason) {
            $ok = $hasExtension($ext);
            $items[] = [
                'key' => "ext_{$ext}",
                'category' => 'Mandatory PHP Extensions',
                'label' => "PHP Extension: {$ext}",
                'current' => $ok ? 'Loaded' : 'Missing',
                'mandatory' => true,
                'status' => $ok ? 'passed' : 'failed',
                'help' => $ok ? $reason : "{$reason} Enable '{$ext}' in cPanel -> Select PHP Version (PHP Selector).",
            ];
        }

        // 3. Recommended / Optional Extensions (GD/Imagick, Intl, Zip)
        $hasImageExt = $hasExtension('gd') || $hasExtension('imagick');
        $items[] = [
            'key' => 'ext_image',
            'category' => 'Recommended Extensions',
            'label' => 'Image Processing Extension (GD or Imagick)',
            'current' => $hasExtension('gd') ? 'GD Loaded' : ($hasExtension('imagick') ? 'Imagick Loaded' : 'Missing'),
            'mandatory' => false,
            'status' => $hasImageExt ? 'passed' : 'warning',
            'help' => $hasImageExt
                ? 'Image processing extension available.'
                : 'Recommended for image optimization and QR generation. Enable GD in cPanel -> Select PHP Version.',
        ];

        foreach (['intl' => 'Recommended for localized date/currency formatting.', 'zip' => 'Recommended for archive utilities.'] as $ext => $help) {
            $ok = $hasExtension($ext);
            $items[] = [
                'key' => "ext_{$ext}",
                'category' => 'Recommended Extensions',
                'label' => "PHP Extension: {$ext}",
                'current' => $ok ? 'Loaded' : 'Missing',
                'mandatory' => false,
                'status' => $ok ? 'passed' : 'warning',
                'help' => $ok ? $help : "{$help} Enable '{$ext}' in cPanel if available.",
            ];
        }

        // 4. Writable Directories & .env Target
        $writableDirs = $overrides['writable_paths'] ?? [
            'storage' => storage_path(),
            'storage/app' => storage_path('app'),
            'storage/framework' => storage_path('framework'),
            'storage/framework/sessions' => storage_path('framework/sessions'),
            'storage/framework/views' => storage_path('framework/views'),
            'storage/logs' => storage_path('logs'),
            'bootstrap/cache' => base_path('bootstrap/cache'),
        ];

        foreach ($writableDirs as $label => $path) {
            $exists = File::exists($path);
            $writable = $exists ? is_writable($path) : is_writable(dirname($path));
            $items[] = [
                'key' => 'perm_'.str_replace(['/', '\\'], '_', $label),
                'category' => 'Directory & Config Permissions',
                'label' => "Writable: {$label}/",
                'current' => $writable ? 'Writable' : 'Not Writable',
                'mandatory' => true,
                'status' => $writable ? 'passed' : 'failed',
                'help' => $writable
                    ? 'Write permissions verified.'
                    : "Set directory permissions to 0755 (or 0775) in cPanel File Manager for {$label}/.",
            ];
        }

        $envPath = InstallerState::envFilePath();
        $envExists = File::exists($envPath);
        $envWritable = $overrides['env_writable'] ?? ($envExists ? is_writable($envPath) : is_writable(dirname($envPath)));
        $items[] = [
            'key' => 'perm_env',
            'category' => 'Directory & Config Permissions',
            'label' => $envExists ? 'Writable: .env configuration file' : 'Writable: application root for generating .env',
            'current' => $envWritable ? 'Writable' : 'Not Writable',
            'mandatory' => true,
            'status' => $envWritable ? 'passed' : 'failed',
            'help' => $envWritable
                ? 'Ready to write production .env configuration.'
                : 'Ensure the application root directory is writable (0755) so .env can be created safely.',
        ];

        // 5. Composer Dependencies & Built Assets
        $vendorExists = $overrides['vendor_exists'] ?? File::exists(base_path('vendor/autoload.php'));
        $corePackagesMissing = [];
        if ($vendorExists) {
            foreach (array_keys($composer['require'] ?? []) as $package) {
                if ($package === 'php' || str_starts_with($package, 'ext-')) {
                    continue;
                }
                if (! File::isDirectory(base_path("vendor/{$package}"))) {
                    $corePackagesMissing[] = $package;
                }
            }
        }
        $depsOk = $vendorExists && empty($corePackagesMissing);
        $items[] = [
            'key' => 'composer_vendor',
            'category' => 'Dependencies & Build',
            'label' => 'Production Composer Dependencies (vendor/)',
            'current' => $depsOk ? 'All Installed' : ($vendorExists ? 'Missing: '.implode(', ', $corePackagesMissing) : 'vendor/ Missing'),
            'mandatory' => true,
            'status' => $depsOk ? 'passed' : 'failed',
            'help' => $depsOk
                ? 'All packages declared in composer.json are bundled.'
                : 'Upload the full distribution ZIP containing vendor/, or run in cPanel Terminal: composer install --no-dev --optimize-autoloader',
        ];

        $manifestExists = File::exists(public_path('build/manifest.json'));
        $items[] = [
            'key' => 'vite_manifest',
            'category' => 'Dependencies & Build',
            'label' => 'Compiled Frontend Assets (public/build/manifest.json)',
            'current' => $manifestExists ? 'Available' : 'Missing',
            'mandatory' => true,
            'status' => $manifestExists ? 'passed' : 'failed',
            'help' => $manifestExists
                ? 'Compiled Vite production assets detected.'
                : 'Ensure public/build/ from the ZIP archive was uploaded into your web root.',
        ];

        // 6. Server Limits & HTTPS
        $memoryLimit = ini_get('memory_limit') ?: 'Unknown';
        $memoryBytes = $this->toBytes($memoryLimit);
        $memoryOk = $memoryBytes < 0 || $memoryBytes >= 128 * 1024 * 1024;
        $items[] = [
            'key' => 'memory_limit',
            'category' => 'Server Environment',
            'label' => 'PHP Memory Limit (>= 128M recommended)',
            'current' => (string) $memoryLimit,
            'mandatory' => false,
            'status' => $memoryOk ? 'passed' : 'warning',
            'help' => $memoryOk
                ? 'Sufficient memory limit available.'
                : 'Increase memory_limit to at least 128M in cPanel -> MultiPHP INI Editor.',
        ];

        $uploadMax = ini_get('upload_max_filesize') ?: 'Unknown';
        $postMax = ini_get('post_max_size') ?: 'Unknown';
        $uploadBytes = $this->toBytes($uploadMax);
        $uploadOk = $uploadBytes <= 0 || $uploadBytes >= 5 * 1024 * 1024;
        $items[] = [
            'key' => 'upload_limits',
            'category' => 'Server Environment',
            'label' => 'File Upload Limit (upload_max_filesize / post_max_size)',
            'current' => "{$uploadMax} / {$postMax}",
            'mandatory' => false,
            'status' => $uploadOk ? 'passed' : 'warning',
            'help' => $uploadOk
                ? 'Adequate for logo and product image uploads.'
                : 'Increase upload_max_filesize and post_max_size to >= 10M in MultiPHP INI Editor for logo/product uploads.',
        ];

        $isHttps = $request->isSecure() || strtolower((string) $request->header('X-Forwarded-Proto')) === 'https';
        $items[] = [
            'key' => 'https_available',
            'category' => 'Server Environment',
            'label' => 'HTTPS / SSL Certificate',
            'current' => $isHttps ? 'HTTPS Active' : 'HTTP Detected',
            'mandatory' => false,
            'status' => $isHttps ? 'passed' : 'warning',
            'help' => $isHttps
                ? 'Encrypted HTTPS connection active.'
                : 'Enable AutoSSL / Let\'s Encrypt in cPanel -> SSL/TLS Status before launching publicly.',
        ];

        $hasFailures = collect($items)->contains(fn ($item) => $item['mandatory'] && $item['status'] === 'failed');

        return [
            'items' => $items,
            'can_proceed' => ! $hasFailures,
            'summary' => [
                'passed' => collect($items)->where('status', 'passed')->count(),
                'warning' => collect($items)->where('status', 'warning')->count(),
                'failed' => collect($items)->where('status', 'failed')->count(),
            ],
            'composer_php_constraint' => $composer['require']['php'] ?? '^8.2',
            'laravel_version' => app()->version(),
        ];
    }

    protected function readComposerMetadata(): array
    {
        $path = base_path('composer.json');
        if (! File::exists($path)) {
            return ['require' => ['php' => '^8.2']];
        }

        $decoded = json_decode((string) @file_get_contents($path), true);

        return is_array($decoded) ? $decoded : ['require' => ['php' => '^8.2']];
    }

    protected function extractMinPhpVersion(string $constraint): string
    {
        if (preg_match('/(\d+\.\d+(?:\.\d+)?)/', $constraint, $matches)) {
            return $matches[1];
        }

        return '8.2';
    }

    protected function toBytes(string $val): int
    {
        $val = trim($val);
        if ($val === '-1') {
            return -1;
        }
        $last = strtolower(substr($val, -1));
        $num = (int) $val;

        return match ($last) {
            'g' => $num * 1024 * 1024 * 1024,
            'm' => $num * 1024 * 1024,
            'k' => $num * 1024,
            default => $num,
        };
    }
}

