<?php

use App\Http\Controllers\Api\ChatAssistantController;
use App\Http\Controllers\Api\NewsletterController;
use Illuminate\Support\Facades\Route;

Route::post('/chat/message', [ChatAssistantController::class, 'send'])->name('api.chat.send');
Route::get('/chat/session/{token}', [ChatAssistantController::class, 'showSession'])->name('api.chat.session');
Route::post('/chat/lead', [ChatAssistantController::class, 'submitLead'])->name('api.chat.lead');
Route::post('/newsletter', [NewsletterController::class, 'subscribe'])->name('api.newsletter.subscribe');
