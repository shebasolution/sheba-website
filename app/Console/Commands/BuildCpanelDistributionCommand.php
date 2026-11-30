<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;
use ZipArchive;

class BuildCpanelDistributionCommand extends Command
{
    protected $signature = 'sheba:package-cpanel {--output=storage/app/dist/sheba-solutions-cpanel.zip : Relative path for generated ZIP}';

    protected $description = 'Assemble a clean, cPanel-ready self-installing distribution ZIP archive.';

    public function handle(): int
    {
        if (! class_exists(ZipArchive::class)) {
            $this->error('PHP zip extension (ZipArchive) is not enabled in CLI PHP.');

            return self::FAILURE;
        }

        $manifestPath = public_path('build/manifest.json');
        if (! File::exists($manifestPath)) {
            $this->error('Compiled frontend assets missing (public/build/manifest.json). Run `npm run build` first.');

            return self::FAILURE;
        }

        if (! File::exists(base_path('vendor/autoload.php'))) {
            $this->error('vendor/autoload.php is missing. Run `composer install --no-dev --optimize-autoloader` first.');

            return self::FAILURE;
        }

        $outputRelative = (string) $this->option('output');
        $outputPath = base_path($outputRelative);
        File::ensureDirectoryExists(dirname($outputPath), 0755, true);

        if (File::exists($outputPath)) {
            File::delete($outputPath);
        }

        $zip = new ZipArchive;
        if ($zip->open($outputPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            $this->error('Unable to open ZIP archive at '.$outputPath);

            return self::FAILURE;
        }

        $includeDirectories = [
            'app',
            'bootstrap',
            'config',
            'database',
            'public/build',
            'resources',
            'routes',
            'vendor',
        ];

        $includeFiles = [
            '.htaccess',
            '.env.example',
            'artisan',
            'composer.json',
            'composer.lock',
            'package.json',
            'public/.htaccess',
            'public/index.php',
            'public/robots.txt',
            'docs/INSTALLATION.md',
            'docs/ARCHITECTURE.md',
            'docs/DECISIONS.md',
        ];

        $excludedPatterns = [
            '#.git/#',
            '#/node_modules/#',
            '#bootstrap/cache/.*\.php$#',
            '#storage/app/installed\.lock$#',
            '#storage/framework/installer\.#',
            '#storage/logs/.*\.log$#',
            '#\.env$#',
            '#\.env\..*\.bak$#',
            '#\.phpunit#',
        ];

        $fileCount = 0;

        foreach ($includeFiles as $relFile) {
            $full = base_path($relFile);
            if (File::exists($full) && is_file($full)) {
                $zip->addFile($full, str_replace('\\', '/', $relFile));
                $fileCount++;
            }
        }

        foreach ($includeDirectories as $dir) {
            $fullDir = base_path($dir);
            if (! File::isDirectory($fullDir)) {
                continue;
            }

            $iterator = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($fullDir, RecursiveDirectoryIterator::SKIP_DOTS),
                RecursiveIteratorIterator::SELF_FIRST
            );

            foreach ($iterator as $file) {
                $fullPath = $file->getPathname();
                $relative = ltrim(str_replace(['\\', str_replace('\\', '/', base_path()).'/'], ['/', ''], str_replace('\\', '/', $fullPath)), '/');

                if ($this->matchesExcluded($relative, $excludedPatterns)) {
                    continue;
                }

                if ($file->isDir()) {
                    $zip->addEmptyDir($relative);
                } else {
                    $zip->addFile($fullPath, $relative);
                    $fileCount++;
                }
            }
        }

        // Create clean writable empty storage & public/uploads directory skeleton (zero logs/locks)
        $emptyDirs = [
            'bootstrap/cache',
            'public/uploads',
            'storage/app/public',
            'storage/framework/cache/data',
            'storage/framework/sessions',
            'storage/framework/views',
            'storage/logs',
        ];

        foreach ($emptyDirs as $emptyDir) {
            $zip->addEmptyDir($emptyDir);
            $gitignore = base_path($emptyDir.'/.gitignore');
            if (File::exists($gitignore)) {
                $zip->addFile($gitignore, $emptyDir.'/.gitignore');
                $fileCount++;
            }
        }

        $zip->close();

        $sizeMb = round(filesize($outputPath) / (1024 * 1024), 2);
        $this->info("cPanel distribution package created: {$outputPath}");
        $this->info("Total files archived: {$fileCount} ({$sizeMb} MB)");
        $this->line('Note: Remember to run `composer install --no-dev --optimize-autoloader` in CI/staging before building a final public customer ZIP.');

        return self::SUCCESS;
    }

    protected function matchesExcluded(string $relative, array $patterns): bool
    {
        foreach ($patterns as $pattern) {
            if (preg_match($pattern, $relative)) {
                return true;
            }
        }

        return false;
    }
}

