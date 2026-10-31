<?php

use App\Http\Controllers\Api\ChatAssistantController;
use App\Http\Controllers\Api\NewsletterController;
use Illuminate\Support\Facades\Route;

Route::post('/chat/message', [ChatAssistantController::class, 'send'])->name('api.chat.send');
Route::post('/newsletter', [NewsletterController::class, 'subscribe'])->name('api.newsletter.subscribe');
