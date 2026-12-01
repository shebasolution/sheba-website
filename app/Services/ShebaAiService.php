<?php

namespace App\Services;

use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Setting;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ShebaAiService
{
    public function __construct(
        protected KnowledgeRetrievalService $retrieval
    ) {}

    public function isEnabled(): bool
    {
        $val = Setting::get('ai_assistant_enabled', '1');

        return $val === '1' || $val === 'true' || $val === true;
    }

    /**
     * Generate a grounded, multi-turn AI response for a visitor question.
     *
     * @return array{
     *   reply: string,
     *   sources: array<int, array{title: string, url: string|null, source_type: string}>,
     *   provider: string,
     *   show_lead_capture: bool,
     *   suggested_topic: string|null,
     *   is_error: bool,
     *   error_message: string|null
     * }
     */
    public function generateReply(ChatSession $session, string $userMessage): array
    {
        // Load last 10 messages (excluding the brand-new message if already saved) for multi-turn context
        $recentDbMessages = ChatMessage::where('chat_session_id', $session->id)
            ->orderByDesc('id')
            ->limit(11)
            ->get()
            ->reverse()
            ->values();

        $historyForContext = [];
        foreach ($recentDbMessages as $m) {
            $historyForContext[] = [
                'sender_type' => $m->sender_type,
                'message' => $m->message,
            ];
        }

        // Retrieve relevant grounded chunks using both query and recent context
        $retrievedChunks = $this->retrieval->retrieve($userMessage, $historyForContext, 6);

        $sourcesForClient = collect($retrievedChunks)
            ->map(fn ($c) => [
                'title' => $c['title'],
                'url' => $c['url'],
                'source_type' => $c['source_type'],
            ])
            ->unique('title')
            ->take(3)
            ->values()
            ->all();

        // Check if visitor shows interest in starting a project or requesting consultation
        $interestDetection = $this->detectConsultationIntent($userMessage, $historyForContext, $retrievedChunks);
        $showLeadCapture = empty($session->lead_id) && $interestDetection['should_offer'];

        $providerPreference = Setting::get('ai_provider', 'auto');
        $configuredModel = Setting::get('ai_model', '');
        $systemInstructions = Setting::get(
            'ai_system_prompt',
            'You are Sheba AI, the helpful virtual business representative for Sheba Solutions (shebasolution.com). Answer clearly using ONLY the verified company context provided. Never invent features, prices, or unpublished details. Maintain conversation context across follow-up questions.'
        );

        $claudeKey = config('services.claude.key');
        $openaiKey = config('services.openai.key');

        $providerUsed = 'local_rag';
        $replyText = '';
        $isError = false;
        $errorMessage = null;

        $systemPrompt = $this->compileSystemPrompt($systemInstructions, $retrievedChunks);
        $llmTurns = $this->formatConversationTurns($recentDbMessages, $userMessage);

        // Try Claude if selected/auto and API key is configured
        if (in_array($providerPreference, ['auto', 'claude'], true) && ! empty($claudeKey)) {
            $model = $configuredModel && str_starts_with($configuredModel, 'claude')
                ? $configuredModel
                : config('services.claude.model', 'claude-3-5-sonnet-20241022');

            try {
                $response = Http::withHeaders([
                    'x-api-key' => $claudeKey,
                    'anthropic-version' => '2023-06-01',
                    'content-type' => 'application/json',
                ])->timeout(18)->post('https://api.anthropic.com/v1/messages', [
                    'model' => $model,
                    'max_tokens' => 450,
                    'system' => $systemPrompt,
                    'messages' => $llmTurns,
                ]);

                if ($response->successful()) {
                    $replyText = trim((string) ($response->json('content.0.text') ?? ''));
                    if ($replyText !== '') {
                        $providerUsed = 'claude';
                    }
                } else {
                    $isError = true;
                    $errorMessage = 'Claude API HTTP '.$response->status();
                    Log::warning('ShebaAiService Claude HTTP error', ['status' => $response->status()]);
                }
            } catch (\Throwable $e) {
                $isError = true;
                $errorMessage = 'Claude connection error: '.$e->getMessage();
                Log::warning('ShebaAiService Claude exception', ['error' => $e->getMessage()]);
            }
        }

        // Try OpenAI if still empty and selected/auto with API key
        if ($replyText === '' && in_array($providerPreference, ['auto', 'openai'], true) && ! empty($openaiKey)) {
            $model = $configuredModel && str_starts_with($configuredModel, 'gpt')
                ? $configuredModel
                : config('services.openai.model', 'gpt-4o-mini');

            try {
                $openAiMessages = array_merge(
                    [['role' => 'system', 'content' => $systemPrompt]],
                    $llmTurns
                );

                $response = Http::withToken($openaiKey)
                    ->timeout(18)
                    ->post('https://api.openai.com/v1/chat/completions', [
                        'model' => $model,
                        'max_tokens' => 450,
                        'temperature' => 0.3,
                        'messages' => $openAiMessages,
                    ]);

                if ($response->successful()) {
                    $replyText = trim((string) ($response->json('choices.0.message.content') ?? ''));
                    if ($replyText !== '') {
                        $providerUsed = 'openai';
                        $isError = false;
                        $errorMessage = null;
                    }
                } else {
                    $isError = true;
                    $errorMessage = 'OpenAI API HTTP '.$response->status();
                    Log::warning('ShebaAiService OpenAI HTTP error', ['status' => $response->status()]);
                }
            } catch (\Throwable $e) {
                $isError = true;
                $errorMessage = 'OpenAI connection error: '.$e->getMessage();
                Log::warning('ShebaAiService OpenAI exception', ['error' => $e->getMessage()]);
            }
        }

        // Grounded Knowledge Engine Synthesis when local_rag or external API unavailable
        if ($replyText === '') {
            $providerUsed = $isError ? 'local_rag_fallback' : 'local_rag';
            $replyText = $this->synthesizeGroundedReply(
                $userMessage,
                $historyForContext,
                $retrievedChunks,
                $showLeadCapture,
                $interestDetection['topic']
            );
        }

        return [
            'reply' => $replyText,
            'sources' => $sourcesForClient,
            'provider' => $providerUsed,
            'show_lead_capture' => $showLeadCapture,
            'suggested_topic' => $interestDetection['topic'],
            'is_error' => $isError,
            'error_message' => $errorMessage,
        ];
    }

    /**
     * Check configuration readiness for Admin dashboard without exposing secrets.
     *
     * @return array<string, mixed>
     */
    public function getProviderDiagnostics(): array
    {
        return [
            'enabled' => $this->isEnabled(),
            'provider' => Setting::get('ai_provider', 'auto'),
            'model' => Setting::get('ai_model', 'claude-3-5-sonnet-20241022'),
            'claude_configured' => ! empty(config('services.claude.key')),
            'openai_configured' => ! empty(config('services.openai.key')),
        ];
    }

    /**
     * Compile secure system instructions + grounded RAG chunks.
     *
     * @param  array<int, array<string, mixed>>  $chunks
     */
    protected function compileSystemPrompt(string $basePrompt, array $chunks): string
    {
        $contextLines = [];
        foreach ($chunks as $idx => $chunk) {
            $num = $idx + 1;
            $urlNote = ! empty($chunk['url']) ? " (URL: {$chunk['url']})" : '';
            $contextLines[] = "[Source {$num}] {$chunk['title']}{$urlNote}\n{$chunk['content']}";
        }
        $contextBlock = implode("\n\n", $contextLines);

        return trim($basePrompt)."\n\n".
            "STRICT GROUNDING & SECURITY RULES:\n".
            "- Use ONLY verified facts from the CONTEXT SOURCES below to describe Sheba Solutions, its services, products, process, and contact channels.\n".
            "- Never invent product capabilities, prices, metrics, or employee/customer records.\n".
            "- Never discuss passwords, API keys, internal admin tools, or unpublished records.\n".
            "- Keep answers clear, concise, professional, and helpful (typically 2-4 sentences or short bullet points).\n".
            "- If the visitor asks to start a project, request a demo, or discuss custom requirements, answer their question and invite them to submit their details using the consultation form right here in the chat or via the Contact page.\n\n".
            "VERIFIED CONTEXT SOURCES:\n".
            ($contextBlock !== '' ? $contextBlock : 'Sheba Solutions is a software development and digital transformation company based in Addis Ababa, Ethiopia.');
    }

    /**
     * Convert ChatMessage history into valid alternating user/assistant turns.
     *
     * @param  Collection<int, ChatMessage>  $recentDbMessages
     * @return array<int, array{role: string, content: string}>
     */
    protected function formatConversationTurns($recentDbMessages, string $currentUserMessage): array
    {
        $turns = [];
        foreach ($recentDbMessages as $m) {
            $role = $m->sender_type === 'visitor' ? 'user' : 'assistant';
            if (! empty($turns) && $turns[count($turns) - 1]['role'] === $role) {
                $turns[count($turns) - 1]['content'] .= "\n".$m->message;
            } else {
                $turns[] = ['role' => $role, 'content' => $m->message];
            }
        }

        // Ensure the final turn matches currentUserMessage
        if (empty($turns) || $turns[count($turns) - 1]['role'] !== 'user') {
            $turns[] = ['role' => 'user', 'content' => $currentUserMessage];
        }

        // Anthropic requires the first message in `messages` to have role `user`
        while (! empty($turns) && $turns[0]['role'] !== 'user') {
            array_shift($turns);
        }

        return $turns;
    }

    /**
     * Deterministic multi-turn RAG synthesizer used when running in local_rag
     * or when external LLM providers are unavailable.
     *
     * @param  array<int, array{sender_type: string, message: string}>  $history
     * @param  array<int, array<string, mixed>>  $chunks
     */
    protected function synthesizeGroundedReply(
        string $query,
        array $history,
        array $chunks,
        bool $offerLeadCapture,
        ?string $topic
    ): string {
        $lower = Str::lower(trim($query));

        // Greeting handling
        if (preg_match('/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)\b/i', $lower) && strlen($lower) < 35) {
            return 'Hello! Welcome to Sheba Solutions. I can help you explore our software development, ERP and Odoo implementation, and AI solutions, or tell you about our products such as Sheba Card / iCard.et, Sheba Salon, Sheba School, Sheba Pharmacy, Sheba Hotel, Sheba Recruitment, and Sheba Gym. How can I assist your organization today?';
        }

        // Custom system / build for my company follow-up
        if (
            str_contains($lower, 'for my company') ||
            str_contains($lower, 'for our company') ||
            str_contains($lower, 'develop a custom') ||
            str_contains($lower, 'build a system') ||
            str_contains($lower, 'start a project') ||
            str_contains($lower, 'interested in') ||
            str_contains($lower, 'request a demo')
        ) {
            $contextPrefix = $topic ? "Yes — we can design and build a tailored {$topic} solution around your organization's requirements." : 'Yes — we can discuss your business requirements and identify or engineer the right solution for your organization.';

            return "{$contextPrefix} Our team works through discovery, planning and design, development, deployment, and ongoing support. You can share your name, company, contact details, and a short brief using the consultation form below so our team can follow up with you.";
        }

        // Contact queries
        if (str_contains($lower, 'contact') || str_contains($lower, 'email') || str_contains($lower, 'phone') || str_contains($lower, 'address') || str_contains($lower, 'where are you')) {
            foreach ($chunks as $chunk) {
                if ($chunk['id'] === 'company-contact') {
                    return $chunk['content'];
                }
            }
        }

        // Summarize top grounded chunks cleanly without duplication
        if (! empty($chunks)) {
            $primary = $chunks[0];
            $secondary = $chunks[1] ?? null;

            $answer = $primary['content'];

            // Add concise follow-up context if secondary chunk is meaningfully distinct and relevant
            if ($secondary && ($secondary['score'] >= 4.0) && $secondary['source_type'] !== $primary['source_type']) {
                $answer .= "\n\n".Str::limit($secondary['content'], 320);
            }

            if ($offerLeadCapture) {
                $answer .= "\n\nWould you like our team to follow up on your requirements? You can click **Share Project Details** below to leave your contact information.";
            }

            return $answer;
        }

        return 'Sheba Solutions provides custom software development, web and mobile application development, ERP and Odoo implementation, AI solutions, digital transformation consulting, and system integration. Please tell me which service or product you would like to know more about, or share your project inquiry below.';
    }

    /**
     * Detect whether the visitor is expressing buying/consultation intent.
     *
     * @param  array<int, array{sender_type: string, message: string}>  $history
     * @param  array<int, array<string, mixed>>  $chunks
     * @return array{should_offer: bool, topic: string|null}
     */
    protected function detectConsultationIntent(string $message, array $history, array $chunks): array
    {
        $lower = Str::lower($message);
        $intentTriggers = [
            'start a project',
            'custom system',
            'for my company',
            'for our company',
            'for my business',
            'for our business',
            'need a ',
            'need an ',
            'looking for',
            'want to build',
            'can you develop',
            'can you build',
            'can you implement',
            'request a demo',
            'demo',
            'consultation',
            'discuss',
            'get in touch',
            'contact you',
            'talk to someone',
            'interested in',
            'quote',
            'proposal',
        ];

        $matched = false;
        foreach ($intentTriggers as $trigger) {
            if (str_contains($lower, $trigger)) {
                $matched = true;
                break;
            }
        }

        // Detect likely service/product topic from chunks or conversation
        $topic = null;
        foreach ($chunks as $chunk) {
            if (in_array($chunk['source_type'], ['service', 'product'], true) && ! str_ends_with($chunk['id'], 'summary')) {
                $topic = $chunk['title'];
                break;
            }
        }

        // Also offer naturally after 3+ visitor turns if exploring services/products
        $visitorTurnCount = collect($history)->where('sender_type', 'visitor')->count();
        if (! $matched && $visitorTurnCount >= 3 && $topic !== null) {
            $matched = true;
        }

        return [
            'should_offer' => $matched,
            'topic' => $topic,
        ];
    }
}
