<?php

use App\Http\Controllers\InstallerController;
use Illuminate\Support\Facades\Route;

Route::middleware(['installer.guest'])
    ->prefix('install')
    ->name('installer.')
    ->group(function () {
        Route::get('/', [InstallerController::class, 'welcome'])->name('welcome');
        Route::get('/requirements', [InstallerController::class, 'requirements'])->name('requirements');
        Route::get('/database', [InstallerController::class, 'database'])->name('database');
        Route::get('/application', [InstallerController::class, 'application'])->name('application');
        Route::get('/admin', [InstallerController::class, 'admin'])->name('admin');
        Route::get('/execute', [InstallerController::class, 'installPage'])->name('install');

        Route::middleware('throttle:30,1')->group(function () {
            Route::post('/database/test', [InstallerController::class, 'testDatabase'])->name('database.test');
            Route::post('/database', [InstallerController::class, 'saveDatabase'])->name('database.save');
            Route::post('/application', [InstallerController::class, 'saveApplication'])->name('application.save');
            Route::post('/admin', [InstallerController::class, 'saveAdmin'])->name('admin.save');
            Route::post('/execute', [InstallerController::class, 'execute'])->name('execute');
        });
    });

