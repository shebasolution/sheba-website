<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AiKnowledgeSource;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Lead;
use App\Models\Setting;
use App\Services\KnowledgeRetrievalService;
use App\Services\ShebaAiService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AiAssistantController extends Controller
{
    public function __construct(
        protected ShebaAiService $aiService,
        protected KnowledgeRetrievalService $retrievalService
    ) {}

    public function index(): Response
    {
        $sessions = ChatSession::with(['messages', 'lead'])
            ->latest('updated_at')
            ->paginate(20);

        $knowledgeSources = AiKnowledgeSource::with('updater')
            ->orderByDesc('priority')
            ->latest()
            ->get();

        $usageStats = [
            'total_sessions' => ChatSession::count(),
            'total_messages' => ChatMessage::count(),
            'ai_leads' => Lead::where('type', 'ai_chat')->count(),
            'error_count' => ChatMessage::where('is_error', true)->count(),
        ];

        $recentErrors = ChatMessage::where('is_error', true)
            ->latest()
            ->take(10)
            ->get(['id', 'chat_session_id', 'provider', 'error_message', 'created_at']);

        return Inertia::render('Admin/AiAssistant/Index', [
            'sessions' => $sessions,
            'knowledgeSources' => $knowledgeSources,
            'corpusStats' => $this->retrievalService->getCorpusStats(),
            'usageStats' => $usageStats,
            'recentErrors' => $recentErrors,
            'diagnostics' => $this->aiService->getProviderDiagnostics(),
            'aiSettings' => [
                'ai_assistant_enabled' => Setting::get('ai_assistant_enabled', '1') === '1',
                'ai_provider' => Setting::get('ai_provider', 'auto'),
                'ai_model' => Setting::get('ai_model', 'claude-3-5-sonnet-20241022'),
                'ai_system_prompt' => Setting::get('ai_system_prompt', ''),
            ],
        ]);
    }

    public function updateSettings(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ai_assistant_enabled' => ['required', 'boolean'],
            'ai_provider' => ['required', 'string', 'in:auto,claude,openai,local_rag'],
            'ai_model' => ['nullable', 'string', 'max:120'],
            'ai_system_prompt' => ['required', 'string', 'max:4000'],
        ]);

        Setting::set('ai_assistant_enabled', $validated['ai_assistant_enabled'] ? '1' : '0', 'ai');
        Setting::set('ai_provider', $validated['ai_provider'], 'ai');
        Setting::set('ai_model', $validated['ai_model'] ?? 'claude-3-5-sonnet-20241022', 'ai');
        Setting::set('ai_system_prompt', $validated['ai_system_prompt'], 'ai');

        return redirect()->back()->with('success', 'Sheba AI configuration updated successfully.');
    }

    public function storeKnowledge(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:80'],
            'content' => ['required', 'string'],
            'keywords_input' => ['nullable', 'string', 'max:500'],
            'priority' => ['nullable', 'integer', 'min:0', 'max:100'],
            'is_approved' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $keywords = $this->parseKeywords($validated['keywords_input'] ?? '');

        AiKnowledgeSource::create([
            'title' => $validated['title'],
            'category' => $validated['category'],
            'content' => $validated['content'],
            'source_type' => 'manual',
            'keywords' => $keywords,
            'priority' => $validated['priority'] ?? 5,
            'is_approved' => $request->boolean('is_approved', true),
            'is_active' => $request->boolean('is_active', true),
            'updated_by' => $request->user()?->id,
        ]);

        return redirect()->back()->with('success', 'Knowledge source added to Sheba AI corpus.');
    }

    public function updateKnowledge(Request $request, AiKnowledgeSource $aiKnowledgeSource): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:80'],
            'content' => ['required', 'string'],
            'keywords_input' => ['nullable', 'string', 'max:500'],
            'priority' => ['nullable', 'integer', 'min:0', 'max:100'],
            'is_approved' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $aiKnowledgeSource->update([
            'title' => $validated['title'],
            'category' => $validated['category'],
            'content' => $validated['content'],
            'keywords' => $this->parseKeywords($validated['keywords_input'] ?? ''),
            'priority' => $validated['priority'] ?? $aiKnowledgeSource->priority,
            'is_approved' => $request->boolean('is_approved', $aiKnowledgeSource->is_approved),
            'is_active' => $request->boolean('is_active', $aiKnowledgeSource->is_active),
            'updated_by' => $request->user()?->id,
        ]);

        return redirect()->back()->with('success', 'Knowledge source updated.');
    }

    public function destroyKnowledge(AiKnowledgeSource $aiKnowledgeSource): RedirectResponse
    {
        $aiKnowledgeSource->delete();

        return redirect()->back()->with('success', 'Knowledge source removed.');
    }

    public function destroySession(ChatSession $chatSession): RedirectResponse
    {
        $chatSession->delete();

        return redirect()->back()->with('success', 'Conversation removed.');
    }

    /**
     * @return array<int, string>
     */
    protected function parseKeywords(string $input): array
    {
        if (trim($input) === '') {
            return [];
        }

        return array_values(array_filter(array_map('trim', explode(',', $input))));
    }
}

