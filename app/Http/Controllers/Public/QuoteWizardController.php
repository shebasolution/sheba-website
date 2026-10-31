<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\QuoteRequest;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class QuoteWizardController extends Controller
{
    /**
     * Display the Project Cost Estimator / Quote Wizard.
     */
    public function index(): Response
    {
        $services = Service::active()->get(['name', 'slug', 'description', 'icon']);

        return Inertia::render('Public/QuoteWizard', [
            'services' => $services,
            'meta' => [
                'title' => 'Project Cost Estimator & Quote Calculator - Sheba Solutions',
                'description' => 'Calculate instant indicative cost ranges and development timelines for your custom software, ERP, or AI solution in USD and ETB.',
            ],
        ]);
    }

    /**
     * Handle quote calculation and CRM lead creation.
     */
    public function submit(Request $request): JsonResponse|RedirectResponse
    {
        // Rate limiting: max 10 quote calculations per 10 minutes per IP
        $throttleKey = 'quote-calc:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 10)) {
            throw ValidationException::withMessages([
                'email' => 'Too many requests. Please wait a few moments.',
            ]);
        }
        RateLimiter::hit($throttleKey, 600);

        $validated = $request->validate([
            'project_type' => ['required', 'string'],
            'platforms' => ['required', 'array', 'min:1'],
            'features' => ['required', 'array', 'min:1'],
            'timeline_urgency' => ['required', 'string'], // normal, fast, immediate
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'company' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ]);

        // Indicative Cost & Timeline Estimation Algorithm
        $baseCost = match ($validated['project_type']) {
            'ERP Systems' => 9000,
            'Custom Software Solutions' => 6000,
            'AI Engineering' => 8000,
            'Agentic AI Solutions' => 10000,
            'Cyber Security' => 4500,
            'Data Analytics' => 5000,
            default => 5000,
        };

        // Platform multiplier
        $platformCount = count($validated['platforms']);
        $platformMultiplier = 1.0 + (($platformCount - 1) * 0.35);

        // Feature adders
        $featureCost = count($validated['features']) * 750;

        // Urgency multiplier
        $urgencyMultiplier = match ($validated['timeline_urgency']) {
            'immediate' => 1.3,
            'fast' => 1.15,
            default => 1.0,
        };

        $totalEstimatedUsd = ($baseCost + $featureCost) * $platformMultiplier * $urgencyMultiplier;
        $minUsd = (int) round($totalEstimatedUsd * 0.9, -2);
        $maxUsd = (int) round($totalEstimatedUsd * 1.25, -2);

        // Approximate ETB conversion rate (e.g. 1 USD ~ 130 ETB indicative)
        $etbRate = 130;
        $minEtb = (int) round(($minUsd * $etbRate) / 1000) * 1000;
        $maxEtb = (int) round(($maxUsd * $etbRate) / 1000) * 1000;

        // Estimated weeks
        $timelineWeeks = match ($validated['project_type']) {
            'ERP Systems' => 8,
            'Agentic AI Solutions' => 6,
            'Custom Software Solutions' => 6,
            default => 4,
        };
        if ($validated['timeline_urgency'] === 'immediate') {
            $timelineWeeks = max(3, (int) round($timelineWeeks * 0.7));
        }

        // Store Lead & Quote Request
        $lead = Lead::create([
            'type' => 'quote',
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'company' => $validated['company'] ?? null,
            'service_interested' => $validated['project_type'],
            'budget_range' => "{$minUsd} - {$maxUsd} USD",
            'timeline' => "{$timelineWeeks} Weeks",
            'message' => $validated['notes'] ?? 'Quote generated via interactive wizard.',
            'status' => 'new',
            'metadata' => [
                'platforms' => $validated['platforms'],
                'features' => $validated['features'],
                'urgency' => $validated['timeline_urgency'],
            ],
            'ip_address' => $request->ip(),
        ]);

        $quote = QuoteRequest::create([
            'lead_id' => $lead->id,
            'project_type' => $validated['project_type'],
            'selected_features' => $validated['features'],
            'platform' => $validated['platforms'],
            'estimated_min_usd' => $minUsd,
            'estimated_max_usd' => $maxUsd,
            'estimated_min_etb' => $minEtb,
            'estimated_max_etb' => $maxEtb,
            'timeline_weeks' => $timelineWeeks,
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'quote' => $quote,
            ]);
        }

        return redirect()->back()->with('success', "Quote generated! Indicative range: \${$minUsd} - \${$maxUsd} USD (~ {$minEtb} - {$maxEtb} ETB). Our engineering director will contact you.");
    }
}
