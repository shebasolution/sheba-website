<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Lead;
use App\Models\Service;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    /**
     * Display the Contact page.
     */
    public function index(): Response
    {
        $services = Service::active()->get(['name', 'slug']);
        $faqs = Faq::active()->take(4)->get();

        return Inertia::render('Public/Contact', [
            'services' => $services,
            'faqs' => $faqs,
            'meta' => [
                'title' => 'Contact Us & Start a Project - Sheba Solutions',
                'description' => 'Get in touch with Sheba Solutions engineering team. Offices in Addis Ababa, Ethiopia with international client operations.',
            ],
        ]);
    }

    /**
     * Handle contact lead submission.
     */
    public function submit(Request $request): RedirectResponse
    {
        // 1. Honeypot check
        if ($request->filled('website_url_hp')) {
            // Silently redirect bot submissions without processing
            return redirect()->back()->with('success', 'Your message has been received.');
        }

        // 2. IP Rate limiting (max 5 submissions per 10 minutes per IP)
        $throttleKey = 'contact-submit:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 5)) {
            throw ValidationException::withMessages([
                'email' => 'Too many requests. Please wait a few minutes before submitting again.',
            ]);
        }
        RateLimiter::hit($throttleKey, 600);

        // 3. Validation
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'company' => ['nullable', 'string', 'max:255'],
            'service_interested' => ['nullable', 'string', 'max:255'],
            'budget_range' => ['nullable', 'string', 'max:100'],
            'message' => ['required', 'string', 'max:3000'],
        ]);

        // 4. Create Lead in CRM
        Lead::create([
            'type' => 'contact',
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'company' => $validated['company'] ?? null,
            'service_interested' => $validated['service_interested'] ?? null,
            'budget_range' => $validated['budget_range'] ?? null,
            'message' => $validated['message'],
            'status' => 'new',
            'ip_address' => $request->ip(),
        ]);

        return redirect()->back()->with('success', 'Thank you! Your message has been sent to our engineering team. We will respond within 24 business hours.');
    }
}
