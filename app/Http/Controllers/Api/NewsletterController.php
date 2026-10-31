<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class NewsletterController extends Controller
{
    /**
     * Subscribe an email address to the newsletter.
     */
    public function subscribe(Request $request): JsonResponse
    {
        $throttleKey = 'newsletter:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            return response()->json([
                'success' => false,
                'message' => 'Too many requests. Please wait a moment.',
            ], 429);
        }
        RateLimiter::hit($throttleKey, 300);

        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        NewsletterSubscriber::updateOrCreate(
            ['email' => $validated['email']],
            [
                'token' => Str::random(32),
                'is_verified' => true,
            ]
        );

        return response()->json([
            'success' => true,
            'message' => 'Thank you for subscribing to Sheba Tech Insights!',
        ]);
    }
}
