<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Lead;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class ChatAssistantController extends Controller
{
    /**
     * Handle incoming chat message from the AI assistant widget.
     */
    public function send(Request $request): JsonResponse
    {
        // 1. IP rate limiting (max 15 messages per 5 minutes per IP)
        $throttleKey = 'chat-assistant:'.$request->ip();
        if (RateLimiter::tooManyAttempts($throttleKey, 15)) {
            return response()->json([
                'success' => false,
                'message' => 'Rate limit exceeded. Please wait a moment or connect directly on WhatsApp.',
                'whatsapp_url' => 'https://wa.me/'.config('services.whatsapp.number', '251911000000'),
            ], 429);
        }
        RateLimiter::hit($throttleKey, 300);

        $validated = $request->validate([
            'session_token' => ['nullable', 'string', 'max:64'],
            'message' => ['required', 'string', 'max:1000'],
            'visitor_name' => ['nullable', 'string', 'max:255'],
            'visitor_email' => ['nullable', 'email', 'max:255'],
            'visitor_phone' => ['nullable', 'string', 'max:50'],
        ]);

        // 2. Retrieve or create chat session
        $token = $validated['session_token'] ?? Str::random(32);
        $session = ChatSession::firstOrCreate(
            ['session_token' => $token],
            [
                'visitor_name' => $validated['visitor_name'] ?? null,
                'visitor_email' => $validated['visitor_email'] ?? null,
                'visitor_phone' => $validated['visitor_phone'] ?? null,
                'ip_address' => $request->ip(),
            ]
        );

        if (! empty($validated['visitor_email']) && empty($session->lead_id)) {
            $session->update([
                'visitor_name' => $validated['visitor_name'] ?? $session->visitor_name,
                'visitor_email' => $validated['visitor_email'],
                'visitor_phone' => $validated['visitor_phone'] ?? $session->visitor_phone,
            ]);

            // Automatically create or link CRM Lead
            $lead = Lead::create([
                'type' => 'ai_chat',
                'name' => $validated['visitor_name'] ?? $session->visitor_name ?? 'Website Visitor',
                'email' => $validated['visitor_email'],
                'phone' => $validated['visitor_phone'] ?? $session->visitor_phone,
                'message' => 'Lead captured via floating Sheba AI Assistant.',
                'status' => 'new',
                'metadata' => ['chat_session_id' => $session->id],
                'ip_address' => $request->ip(),
            ]);
            $session->update(['lead_id' => $lead->id]);
        }

        // Save visitor message
        ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender_type' => 'visitor',
            'message' => $validated['message'],
        ]);

        // 3. Generate Assistant Response (via Claude API or Domain Intelligence Engine)
        $apiKey = env('CLAUDE_API_KEY');
        $systemPrompt = Setting::get(
            'ai_system_prompt',
            'You are Sheba AI, the intelligent virtual consultant for Sheba Solutions (shebasolution.com). We provide: 1. Sheba ERP Systems (inventory, payroll, accounting, multi-branch POS), 2. Custom Software Solutions (web & mobile), 3. AI Engineering & RAG knowledge bases, 4. Agentic AI Solutions (autonomous multi-agent workflows), 5. Cyber Security & Audits, 6. Data Analytics BI, 7. Digital Marketing. Always be concise, helpful, and professional. Mention that pricing estimates can be calculated on our /quote page or through direct WhatsApp consultation (+251 911 000 000).'
        );

        $replyText = '';
        if ($apiKey) {
            try {
                $response = Http::withHeaders([
                    'x-api-key' => $apiKey,
                    'anthropic-version' => '2023-06-01',
                    'content-type' => 'application/json',
                ])->timeout(15)->post('https://api.anthropic.com/v1/messages', [
                    'model' => 'claude-3-5-sonnet-20241022',
                    'max_tokens' => 400,
                    'system' => $systemPrompt,
                    'messages' => [
                        ['role' => 'user', 'content' => $validated['message']],
                    ],
                ]);

                if ($response->successful()) {
                    $json = $response->json();
                    $replyText = $json['content'][0]['text'] ?? '';
                }
            } catch (\Throwable $e) {
                // Graceful fallback on network/API failure
            }
        }

        // Fallback intelligent domain response if no key or API failed
        if (empty($replyText)) {
            $msgLower = strtolower($validated['message']);
            if (str_contains($msgLower, 'erp') || str_contains($msgLower, 'inventory') || str_contains($msgLower, 'accounting')) {
                $replyText = 'Sheba ERP is our unified system connecting multi-branch inventory, compliant tax accounting, HR & payroll, and mobile POS. Would you like an indicative quote or a live demo? You can also calculate your budget on our /quote page!';
            } elseif (str_contains($msgLower, 'agent') || str_contains($msgLower, 'ai') || str_contains($msgLower, 'rag')) {
                $replyText = 'Our AI Engineering team builds both private RAG knowledge assistants and autonomous Agentic AI multi-agent workflows capable of planning, API execution, and zero-hallucination document search. Tell me more about what you wish to automate!';
            } elseif (str_contains($msgLower, 'cost') || str_contains($msgLower, 'price') || str_contains($msgLower, 'quote') || str_contains($msgLower, 'rate')) {
                $replyText = 'We provide transparent milestone pricing in USD and ETB. For instance, mid-sized ERPs typically range from $9,000 to $18,000 (~1.2M - 2.4M ETB). You can run our interactive Project Cost Estimator at /quote for an instant custom calculation!';
            } elseif (str_contains($msgLower, 'security') || str_contains($msgLower, 'audit') || str_contains($msgLower, 'hack')) {
                $replyText = 'Our Cyber Security practice offers Zero-Trust architecture hardening, OWASP Top 10 penetration testing, and compliance verification. All Sheba software models these rigorous security principles.';
            } elseif (str_contains($msgLower, 'contact') || str_contains($msgLower, 'phone') || str_contains($msgLower, 'whatsapp') || str_contains($msgLower, 'human')) {
                $replyText = 'You can reach our engineering director directly on WhatsApp at +251 911 000 000, email us at contact@shebasolution.com, or leave your phone/email right here and we will reach out!';
            } else {
                $replyText = "Hello! I'm Sheba AI. We engineer intelligent enterprise ERPs, bespoke software, Agentic AI, and cyber security systems for organizations in East Africa and globally. How can I assist your project today?";
            }
        }

        // Save bot response
        ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender_type' => 'bot',
            'message' => $replyText,
        ]);

        return response()->json([
            'success' => true,
            'session_token' => $session->session_token,
            'reply' => $replyText,
            'whatsapp_url' => 'https://wa.me/251911000000?text='.urlencode('Hello Sheba Solutions, following up from website chat: '.$validated['message']),
        ]);
    }
}
