<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Public/DesignSystem');
});

Route::get('/design-system', function () {
    return Inertia::render('Public/DesignSystem');
})->name('design-system');
