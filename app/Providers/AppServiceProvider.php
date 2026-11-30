<?php

namespace App\Providers;

use App\Services\Installer\InstallerState;
use Illuminate\Support\Facades\File;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Allow Laravel + Inertia to boot cleanly even before .env or database exists
        if (! InstallerState::isInstalled()) {
            foreach ([
                storage_path('framework/sessions'),
                storage_path('framework/views'),
                storage_path('framework/cache/data'),
                storage_path('logs'),
            ] as $dir) {
                if (! File::exists($dir) && is_writable(dirname($dir))) {
                    @File::makeDirectory($dir, 0755, true);
                }
            }

            config([
                'app.key' => InstallerState::ensureRuntimeInstallerKey(),
                'session.driver' => 'file',
                'cache.default' => 'file',
                'queue.default' => 'sync',
            ]);
        }
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
