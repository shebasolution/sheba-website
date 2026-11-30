<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Lead;
use App\Models\Setting;
use App\Services\ShebaAiService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class ChatAssistantController extends Controller
{
    public function __construct(
        protected ShebaAiService $aiService
    ) {}

    /**
     * Handle incoming chat message from the Sheba AI assistant widget.
     */
    public function send(Request $request): JsonResponse
    {
        if (! $this->aiService->isEnabled()) {
            return response()->json([
                'success' => false,
                'disabled' => true,
                'message' => 'Sheba AI is currently offline. Please reach out via our Contact page.',
            ], 503);
        }

        // 1. IP rate limiting (max 20 messages per 5 minutes per IP)
        $throttleKey = 'chat-assistant:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 20)) {
            return response()->json([
                'success' => false,
                'message' => 'Rate limit exceeded. Please wait a moment before sending another message.',
                'whatsapp_url' => $this->buildWhatsappUrl('Hello Sheba Solutions, I would like to discuss a project.'),
            ], 429);
        }
        RateLimiter::hit($throttleKey, 300);

        $validated = $request->validate([
            'session_token' => ['nullable', 'string', 'max:64'],
            'message' => ['required', 'string', 'max:1500'],
            'visitor_name' => ['nullable', 'string', 'max:255'],
            'visitor_email' => ['nullable', 'email', 'max:255'],
            'visitor_phone' => ['nullable', 'string', 'max:50'],
            'visitor_company' => ['nullable', 'string', 'max:255'],
            'consent_given' => ['nullable', 'boolean'],
        ]);

        // 2. Retrieve or create chat session
        $token = ! empty($validated['session_token']) ? $validated['session_token'] : Str::random(32);
        $session = ChatSession::firstOrCreate(
            ['session_token' => $token],
            [
                'visitor_name' => $validated['visitor_name'] ?? null,
                'visitor_email' => $validated['visitor_email'] ?? null,
                'visitor_phone' => $validated['visitor_phone'] ?? null,
                'visitor_company' => $validated['visitor_company'] ?? null,
                'ip_address' => $request->ip(),
                'status' => 'active',
            ]
        );

        // Preserve inline visitor email lead capture compatibility
        if (! empty($validated['visitor_email']) && empty($session->lead_id)) {
            $session->update([
                'visitor_name' => $validated['visitor_name'] ?? $session->visitor_name,
                'visitor_email' => $validated['visitor_email'],
                'visitor_phone' => $validated['visitor_phone'] ?? $session->visitor_phone,
                'visitor_company' => $validated['visitor_company'] ?? $session->visitor_company,
            ]);

            $lead = Lead::create([
                'type' => 'ai_chat',
                'source' => 'ai_chat',
                'chat_session_id' => $session->id,
                'name' => $validated['visitor_name'] ?? $session->visitor_name ?? 'Website Visitor',
                'email' => $validated['visitor_email'],
                'phone' => $validated['visitor_phone'] ?? $session->visitor_phone,
                'company' => $validated['visitor_company'] ?? $session->visitor_company,
                'message' => $validated['message'],
                'status' => 'new',
                'follow_up_status' => 'pending',
                'consent_given' => (bool) ($validated['consent_given'] ?? true),
                'consent_given_at' => now(),
                'metadata' => ['chat_session_id' => $session->id],
                'ip_address' => $request->ip(),
            ]);
            $session->update(['lead_id' => $lead->id]);
        }

        // 3. Save visitor message
        ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender_type' => 'visitor',
            'message' => $validated['message'],
        ]);

        // 4. Generate grounded multi-turn response via ShebaAiService
        $aiResult = $this->aiService->generateReply($session, $validated['message']);

        // 5. Save bot response with grounded source metadata & diagnostics
        $botMsg = ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender_type' => 'bot',
            'message' => $aiResult['reply'],
            'sources' => $aiResult['sources'],
            'provider' => $aiResult['provider'],
            'is_error' => $aiResult['is_error'],
            'error_message' => $aiResult['error_message'],
        ]);

        $session->update([
            'last_message_at' => now(),
            'message_count' => $session->messages()->count(),
            'interested_item' => $aiResult['suggested_topic'] ?: $session->interested_item,
        ]);

        return response()->json([
            'success' => true,
            'session_token' => $session->session_token,
            'reply' => $aiResult['reply'],
            'sources' => $aiResult['sources'],
            'show_lead_capture' => $aiResult['show_lead_capture'],
            'suggested_topic' => $aiResult['suggested_topic'],
            'lead_captured' => ! empty($session->lead_id),
            'created_at' => $botMsg->created_at?->toIso8601String(),
            'whatsapp_url' => $this->buildWhatsappUrl('Hello Sheba Solutions, following up from website chat: '.$validated['message']),
        ]);
    }

    /**
     * Load persisted conversation history for a visitor's session token.
     */
    public function showSession(string $token): JsonResponse
    {
        if (! $this->aiService->isEnabled()) {
            return response()->json(['success' => false, 'disabled' => true], 503);
        }

        $session = ChatSession::where('session_token', $token)->first();
        if (! $session) {
            return response()->json([
                'success' => true,
                'found' => false,
                'messages' => [],
                'lead_captured' => false,
            ]);
        }

        $messages = $session->messages()
            ->whereIn('sender_type', ['visitor', 'bot'])
            ->get(['id', 'sender_type', 'message', 'sources', 'created_at'])
            ->map(fn (ChatMessage $m) => [
                'id' => $m->id,
                'sender' => $m->sender_type === 'visitor' ? 'visitor' : 'bot',
                'text' => $m->message,
                'sources' => $m->sources ?? [],
                'created_at' => $m->created_at?->toIso8601String(),
            ]);

        return response()->json([
            'success' => true,
            'found' => true,
            'session_token' => $session->session_token,
            'messages' => $messages,
            'lead_captured' => ! empty($session->lead_id),
            'suggested_topic' => $session->interested_item,
        ]);
    }

    /**
     * Capture a consent-verified business inquiry / lead from inside the Sheba AI chat window.
     */
    public function submitLead(Request $request): JsonResponse
    {
        $throttleKey = 'chat-lead-submit:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 6)) {
            return response()->json([
                'success' => false,
                'message' => 'Too many submissions. Please wait a few minutes and try again.',
            ], 429);
        }
        RateLimiter::hit($throttleKey, 600);

        $validated = $request->validate([
            'session_token' => ['nullable', 'string', 'max:64'],
            'name' => ['required', 'string', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'interested_item' => ['nullable', 'string', 'max:255'],
            'project_description' => ['required', 'string', 'max:2500'],
            'consent_given' => ['accepted'],
        ], [
            'consent_given.accepted' => 'Please confirm consent so we can use your contact details to respond to your inquiry.',
        ]);

        $token = ! empty($validated['session_token']) ? $validated['session_token'] : Str::random(32);
        $session = ChatSession::firstOrCreate(
            ['session_token' => $token],
            [
                'ip_address' => $request->ip(),
                'status' => 'lead_captured',
            ]
        );

        $session->update([
            'visitor_name' => $validated['name'],
            'visitor_email' => $validated['email'],
            'visitor_phone' => $validated['phone'] ?? null,
            'visitor_company' => $validated['company'] ?? null,
            'interested_item' => $validated['interested_item'] ?? $session->interested_item,
            'status' => 'lead_captured',
        ]);

        $lead = Lead::create([
            'type' => 'ai_chat',
            'source' => 'ai_chat',
            'chat_session_id' => $session->id,
            'name' => $validated['name'],
            'company' => $validated['company'] ?? null,
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'service_interested' => $validated['interested_item'] ?? null,
            'message' => $validated['project_description'],
            'status' => 'new',
            'follow_up_status' => 'pending',
            'consent_given' => true,
            'consent_given_at' => now(),
            'metadata' => [
                'chat_session_id' => $session->id,
                'session_token' => $session->session_token,
            ],
            'ip_address' => $request->ip(),
        ]);

        $session->update([
            'lead_id' => $lead->id,
            'last_message_at' => now(),
        ]);

        $confirmationText = "Thank you, {$validated['name']}! Your inquiry".
            (! empty($validated['interested_item']) ? " regarding {$validated['interested_item']}" : '').
            ' has been saved. Our team will review your requirements and follow up via email or phone shortly.';

        $botMsg = ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender_type' => 'bot',
            'message' => $confirmationText,
            'provider' => 'system_lead_capture',
        ]);

        $session->update(['message_count' => $session->messages()->count()]);

        return response()->json([
            'success' => true,
            'session_token' => $session->session_token,
            'lead_id' => $lead->id,
            'confirmation_message' => $confirmationText,
            'created_at' => $botMsg->created_at?->toIso8601String(),
        ]);
    }

    protected function buildWhatsappUrl(string $text): string
    {
        $rawNumber = Setting::get('contact_whatsapp')
            ?? Setting::get('whatsapp_number')
            ?? config('services.whatsapp.number', '251911000000');
        $digits = preg_replace('/[^0-9]/', '', (string) $rawNumber) ?: '251911000000';

        return 'https://wa.me/'.$digits.'?text='.urlencode($text);
    }
}
