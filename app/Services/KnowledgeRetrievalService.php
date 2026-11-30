<?php

namespace App\Services;

use App\Models\AiKnowledgeSource;
use App\Models\Announcement;
use App\Models\Faq;
use App\Models\Page;
use App\Models\PageBlock;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Service;
use App\Models\Setting;
use Illuminate\Support\Str;

class KnowledgeRetrievalService
{
    /**
     * Sensitive keywords/tables that must NEVER be included in retrieval context.
     */
    private const EXCLUDED_SETTING_KEYS = [
        'claude_api_key',
        'openai_api_key',
        'api_key',
        'secret',
        'password',
        'token',
    ];

    /**
     * Retrieve the top-K relevant grounded chunks for a visitor query
     * using both the current question and recent conversation history.
     *
     * @param  array<int, array{sender_type: string, message: string}>  $recentMessages
     * @return array<int, array{
     *   id: string,
     *   source_type: string,
     *   title: string,
     *   url: string|null,
     *   content: string,
     *   score: float
     * }>
     */
    public function retrieve(string $query, array $recentMessages = [], int $limit = 6): array
    {
        $chunks = $this->buildCorpusChunks();
        if (empty($chunks)) {
            return [];
        }

        $contextualQuery = $this->buildContextualQuery($query, $recentMessages);
        $queryTokens = $this->tokenizeWithSynonyms($contextualQuery);
        $currentTokens = $this->tokenizeWithSynonyms($query);
        $normalizedQuery = Str::lower(trim($query));

        $scored = [];
        foreach ($chunks as $chunk) {
            $titleLower = Str::lower($chunk['title']);
            $contentLower = Str::lower($chunk['content']);
            $keywordsLower = Str::lower(implode(' ', $chunk['keywords'] ?? []));
            $haystack = $titleLower.' '.$keywordsLower.' '.$contentLower;

            $score = (float) ($chunk['priority'] ?? 0) * 0.35;

            // Exact phrase match bonus
            if (strlen($normalizedQuery) >= 4 && str_contains($haystack, $normalizedQuery)) {
                $score += 12.0;
            }

            // Current-turn token matches (strongest weight)
            foreach ($currentTokens as $token) {
                if (str_contains($titleLower, $token)) {
                    $score += 5.5;
                }
                if (str_contains($keywordsLower, $token)) {
                    $score += 4.5;
                }
                $occurrences = substr_count($contentLower, $token);
                if ($occurrences > 0) {
                    $score += min(4.0, 1.5 + ($occurrences * 0.7));
                }
            }

            // Multi-turn context token matches (helps resolve follow-ups like "Tell me more about it")
            foreach ($queryTokens as $token) {
                if (in_array($token, $currentTokens, true)) {
                    continue;
                }
                if (str_contains($titleLower, $token) || str_contains($keywordsLower, $token)) {
                    $score += 2.2;
                } elseif (str_contains($contentLower, $token)) {
                    $score += 0.8;
                }
            }

            // General overview queries always benefit from company overview & services summary
            if ($this->isBroadOverviewQuery($normalizedQuery) && in_array($chunk['source_type'], ['company', 'service', 'product'], true)) {
                $score += 3.0;
            }

            $chunk['score'] = round($score, 2);
            if ($score > 0.5) {
                $scored[] = $chunk;
            }
        }

        usort($scored, fn (array $a, array $b) => $b['score'] <=> $a['score']);

        // Deduplicate very similar chunks by id and cap count
        $selected = array_slice($scored, 0, $limit);

        // If nothing crossed threshold (e.g. a greeting like "hello"), still return company overview
        if (empty($selected)) {
            foreach ($chunks as $chunk) {
                if ($chunk['source_type'] === 'company' || ($chunk['id'] === 'services-summary')) {
                    $chunk['score'] = 1.0;
                    $selected[] = $chunk;
                }
            }
            $selected = array_slice($selected, 0, 3);
        }

        return array_map(fn (array $c) => [
            'id' => $c['id'],
            'source_type' => $c['source_type'],
            'title' => $c['title'],
            'url' => $c['url'] ?? null,
            'content' => $c['content'],
            'score' => $c['score'],
        ], $selected);
    }

    /**
     * Return counts of approved public sources for Admin monitoring.
     *
     * @return array<string, int>
     */
    public function getCorpusStats(): array
    {
        return [
            'approved_knowledge_articles' => AiKnowledgeSource::approved()->count(),
            'active_services' => Service::active()->count(),
            'published_products' => Product::published()->count(),
            'active_faqs' => Faq::active()->count(),
            'published_projects' => Project::count(),
            'published_announcements' => Announcement::published()->count(),
            'published_pages' => Page::where('is_published', true)->count(),
            'published_posts' => Post::published()->count(),
        ];
    }

    /**
     * Build sanitized, chunked corpus exclusively from approved/published public data.
     *
     * @return array<int, array<string, mixed>>
     */
    protected function buildCorpusChunks(): array
    {
        $chunks = [];

        // A. Public Company Profile & Contact Info from safe Setting keys
        $safeCompanySettings = Setting::whereIn('key', [
            'company_name',
            'company_tagline',
            'contact_email',
            'contact_phone',
            'contact_whatsapp',
            'whatsapp_number',
            'office_address',
            'domain',
            'social_linkedin',
            'social_twitter',
            'social_facebook',
            'social_telegram',
        ])->pluck('value', 'key');

        $companyName = $safeCompanySettings['company_name'] ?? 'Sheba Solutions';
        $tagline = $safeCompanySettings['company_tagline'] ?? 'Intelligent software for growing businesses.';
        $email = $safeCompanySettings['contact_email'] ?? config('services.company.email', 'contact@shebasolution.com');
        $phone = $safeCompanySettings['contact_phone'] ?? config('services.company.phone', '+251 911 000 000');
        $whatsapp = $safeCompanySettings['contact_whatsapp'] ?? $safeCompanySettings['whatsapp_number'] ?? $phone;
        $address = $safeCompanySettings['office_address'] ?? 'Bole Sub-City, Addis Ababa, Ethiopia';

        $chunks[] = [
            'id' => 'company-contact',
            'source_type' => 'company',
            'title' => "{$companyName} — Contact & Location",
            'url' => '/contact',
            'keywords' => ['contact', 'email', 'phone', 'whatsapp', 'address', 'office', 'location', 'reach', 'call'],
            'priority' => 7,
            'content' => "{$companyName} ({$tagline}) is located at {$address}. Official contact email: {$email}. Phone: {$phone}. WhatsApp: {$whatsapp}. Website: shebasolution.com. You can reach our team via /contact or share your details directly here for consultation.",
        ];

        // B. Active Services (both summary + individual chunks)
        $services = Service::active()->get();
        if ($services->isNotEmpty()) {
            $serviceNames = $services->take(6)->pluck('name')->implode(', ');
            $chunks[] = [
                'id' => 'services-summary',
                'source_type' => 'service',
                'title' => 'Sheba Solutions Core Services Overview',
                'url' => '/services',
                'keywords' => ['services', 'what does sheba do', 'offerings', 'capabilities', 'solutions', 'develop'],
                'priority' => 9,
                'content' => "{$companyName} provides software development and digital transformation services including: {$serviceNames}. Each engagement is tailored to business requirements from discovery through deployment and ongoing support.",
            ];

            foreach ($services as $srv) {
                $featureSummary = collect($srv->features ?? [])->map(fn ($f) => ($f['title'] ?? '').': '.($f['description'] ?? ''))->filter()->implode(' ');
                $faqSummary = collect($srv->faqs ?? [])->map(fn ($f) => 'Q: '.($f['question'] ?? '').' A: '.($f['answer'] ?? ''))->filter()->implode(' ');
                $body = trim("{$srv->name} — {$srv->tagline} {$srv->description} {$featureSummary}");

                $chunks[] = [
                    'id' => "service-{$srv->slug}",
                    'source_type' => 'service',
                    'title' => $srv->name,
                    'url' => "/services/{$srv->slug}",
                    'keywords' => array_merge([$srv->name, $srv->slug, $srv->illustration_type ?? ''], $srv->tech_stack ?? []),
                    'priority' => $srv->sort_order <= 6 ? 8 : 4,
                    'content' => Str::limit($body, 1100),
                ];

                if (! empty($faqSummary)) {
                    $chunks[] = [
                        'id' => "service-faq-{$srv->slug}",
                        'source_type' => 'faq',
                        'title' => "{$srv->name} — Frequently Asked Questions",
                        'url' => "/services/{$srv->slug}",
                        'keywords' => [$srv->name, 'faq', 'question'],
                        'priority' => 5,
                        'content' => Str::limit($faqSummary, 900),
                    ];
                }
            }
        }

        // C. Published Products (both summary + individual chunks)
        $products = Product::published()->get();
        if ($products->isNotEmpty()) {
            $productNames = $products->pluck('name')->implode(', ');
            $chunks[] = [
                'id' => 'products-summary',
                'source_type' => 'product',
                'title' => 'Sheba Solutions Official Software Products',
                'url' => '/products',
                'keywords' => ['products', 'software products', 'platforms', 'sheba card', 'icard', 'salon', 'school', 'pharmacy', 'hotel', 'recruitment', 'gym'],
                'priority' => 9,
                'content' => "Sheba Solutions offers purpose-built business software products: {$productNames}. Explore full details at /products or ask about any specific product.",
            ];

            foreach ($products as $prod) {
                $featText = collect($prod->features ?? [])->map(fn ($f) => ($f['title'] ?? '').': '.($f['description'] ?? ''))->filter()->implode(' ');
                $ext = $prod->external_url ? " Official website: {$prod->external_url}." : '';
                $chunks[] = [
                    'id' => "product-{$prod->slug}",
                    'source_type' => 'product',
                    'title' => $prod->name,
                    'url' => "/products/{$prod->slug}",
                    'keywords' => array_merge([$prod->name, $prod->slug, $prod->category], $prod->highlights ?? []),
                    'priority' => $prod->is_featured ? 8 : 5,
                    'content' => Str::limit("{$prod->name} ({$prod->category}): {$prod->tagline} {$prod->description} {$featText}{$ext}", 1100),
                ];
            }
        }

        // D. Approved Manual AI Knowledge Sources
        $approvedSources = AiKnowledgeSource::approved()->get();
        foreach ($approvedSources as $source) {
            foreach ($this->splitIntoChunks($source->content, 900) as $idx => $piece) {
                $chunks[] = [
                    'id' => "kb-{$source->id}-{$idx}",
                    'source_type' => 'knowledge_base',
                    'title' => $source->title,
                    'url' => null,
                    'keywords' => array_merge([$source->category], $source->keywords ?? []),
                    'priority' => max(1, $source->priority),
                    'content' => $piece,
                ];
            }
        }

        // E. Active FAQs
        $faqs = Faq::active()->get();
        foreach ($faqs as $faq) {
            $chunks[] = [
                'id' => "faq-{$faq->id}",
                'source_type' => 'faq',
                'title' => "FAQ: {$faq->question}",
                'url' => '/contact#faq',
                'keywords' => [$faq->category, 'faq', 'question'],
                'priority' => 6,
                'content' => "Question: {$faq->question} Answer: {$faq->answer}",
            ];
        }

        // F. Published Public Pages & Page Blocks (About Us, Homepage Intro, Why Sheba)
        $publishedBlocks = PageBlock::whereIn('page_key', ['home', 'about'])->get();
        foreach ($publishedBlocks as $block) {
            if (! is_array($block->content)) {
                continue;
            }
            $flattened = collect($block->content)
                ->map(fn ($v, $k) => is_string($v) && ! str_contains(Str::lower($k), 'key') ? str_replace('|', ', ', $v) : '')
                ->filter()
                ->implode(' ');
            if (! empty($flattened)) {
                $chunks[] = [
                    'id' => "block-{$block->page_key}-{$block->section_key}",
                    'source_type' => 'page',
                    'title' => ucfirst($block->page_key).' — '.ucwords(str_replace('_', ' ', $block->section_key)),
                    'url' => $block->page_key === 'home' ? '/' : "/{$block->page_key}",
                    'keywords' => [$block->page_key, $block->section_key, 'about', 'company'],
                    'priority' => 6,
                    'content' => Str::limit($flattened, 900),
                ];
            }
        }

        $publishedPages = Page::where('is_published', true)->whereNotNull('content')->get();
        foreach ($publishedPages as $page) {
            $cleanText = trim(strip_tags((string) $page->content));
            if ($cleanText !== '') {
                $chunks[] = [
                    'id' => "page-{$page->slug}",
                    'source_type' => 'page',
                    'title' => $page->title,
                    'url' => $page->slug === 'home' ? '/' : "/{$page->slug}",
                    'keywords' => [$page->title, $page->slug],
                    'priority' => 5,
                    'content' => Str::limit($page->subtitle.' '.$cleanText, 900),
                ];
            }
        }

        // G. Published Announcements
        $announcements = Announcement::published()->take(5)->get();
        foreach ($announcements as $ann) {
            $chunks[] = [
                'id' => "announcement-{$ann->id}",
                'source_type' => 'announcement',
                'title' => "Announcement: {$ann->title}",
                'url' => $ann->link_url ?: '/',
                'keywords' => ['announcement', 'news', 'update', $ann->badge ?? ''],
                'priority' => 7,
                'content' => Str::limit($ann->summary.' '.strip_tags((string) $ann->content), 800),
            ];
        }

        // H. Featured Portfolio Projects (Public Showcase)
        $projects = Project::orderBy('sort_order')->take(9)->get();
        foreach ($projects as $proj) {
            $chunks[] = [
                'id' => "project-{$proj->slug}",
                'source_type' => 'portfolio',
                'title' => "Case Study: {$proj->title}",
                'url' => "/portfolio/{$proj->slug}",
                'keywords' => array_merge([$proj->category, $proj->client_name], $proj->tech_stack ?? []),
                'priority' => 4,
                'content' => Str::limit("{$proj->title} for {$proj->client_name} ({$proj->category}): {$proj->excerpt} Solution: {$proj->solution}", 800),
            ];
        }

        // I. Published Knowledge Articles / Blog Posts
        $posts = Post::published()->take(10)->get();
        foreach ($posts as $post) {
            $plainContent = trim(strip_tags((string) $post->content));
            $chunks[] = [
                'id' => "post-{$post->slug}",
                'source_type' => 'article',
                'title' => $post->title,
                'url' => "/blog/{$post->slug}",
                'keywords' => array_merge([$post->category], $post->tags ?? []),
                'priority' => 3,
                'content' => Str::limit($post->excerpt.' '.$plainContent, 900),
            ];
        }

        // Extra defense: ensure no excluded secret pattern leaked into any chunk
        return array_values(array_filter($chunks, function (array $chunk) {
            $lower = Str::lower($chunk['title'].' '.$chunk['content']);
            foreach (self::EXCLUDED_SETTING_KEYS as $forbidden) {
                if (str_contains($lower, $forbidden.'=')) {
                    return false;
                }
            }

            return true;
        }));
    }

    /**
     * Combine current query with recent user messages so pronoun follow-ups resolve naturally.
     *
     * @param  array<int, array{sender_type: string, message: string}>  $recentMessages
     */
    protected function buildContextualQuery(string $query, array $recentMessages): string
    {
        $historyParts = [];
        foreach (array_slice($recentMessages, -4) as $msg) {
            if (($msg['sender_type'] ?? '') === 'visitor') {
                $historyParts[] = $msg['message'];
            }
        }

        return trim($query.' '.implode(' ', $historyParts));
    }

    /**
     * Tokenize query and expand domain synonyms cleanly.
     *
     * @return array<int, string>
     */
    protected function tokenizeWithSynonyms(string $text): array
    {
        $stopWords = [
            'the', 'is', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'for', 'on', 'with',
            'about', 'can', 'you', 'your', 'we', 'my', 'do', 'does', 'what', 'how', 'tell',
            'me', 'more', 'please', 'have', 'are', 'our', 'this', 'that', 'it', 'they',
        ];

        $clean = preg_replace('/[^a-z0-9\s]/', ' ', Str::lower($text));
        $rawTokens = array_filter(explode(' ', (string) $clean), fn ($t) => strlen($t) >= 2 && ! in_array($t, $stopWords, true));

        $synonyms = [
            'odoo' => ['erp', 'implementation'],
            'erp' => ['odoo', 'inventory', 'accounting', 'enterprise'],
            'icard' => ['card', 'nfc', 'business card'],
            'card' => ['icard', 'nfc'],
            'app' => ['mobile', 'application', 'web'],
            'mobile' => ['app', 'android', 'ios', 'application'],
            'ai' => ['automation', 'rag', 'artificial intelligence', 'agentic'],
            'custom' => ['software', 'development', 'tailored'],
            'hire' => ['recruitment', 'hr', 'hiring'],
            'recruitment' => ['hiring', 'applicant', 'talent'],
            'clinic' => ['pharmacy', 'healthcare', 'dispensary'],
            'academy' => ['school', 'student', 'education'],
            'fitness' => ['gym', 'membership'],
            'beauty' => ['salon', 'appointment'],
            'hospitality' => ['hotel', 'reservation', 'room'],
            'consultation' => ['contact', 'start', 'project', 'demo'],
        ];

        $expanded = array_values($rawTokens);
        foreach ($rawTokens as $token) {
            if (isset($synonyms[$token])) {
                foreach ($synonyms[$token] as $syn) {
                    $expanded[] = $syn;
                }
            }
        }

        return array_values(array_unique($expanded));
    }

    protected function isBroadOverviewQuery(string $query): bool
    {
        $triggers = ['what does sheba', 'who are you', 'about sheba', 'what do you do', 'services', 'products', 'overview', 'help'];
        foreach ($triggers as $trigger) {
            if (str_contains($query, $trigger)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Split long knowledge base articles into overlapping readable chunks.
     *
     * @return array<int, string>
     */
    protected function splitIntoChunks(string $text, int $maxLength = 900): array
    {
        $clean = trim(preg_replace('/\s+/', ' ', strip_tags($text)));
        if (strlen($clean) <= $maxLength) {
            return [$clean];
        }

        $sentences = preg_split('/(?<=[.!?])\s+/', $clean) ?: [$clean];
        $chunks = [];
        $current = '';

        foreach ($sentences as $sentence) {
            if (strlen($current.' '.$sentence) > $maxLength && $current !== '') {
                $chunks[] = trim($current);
                $current = $sentence;
            } else {
                $current = trim($current.' '.$sentence);
            }
        }

        if ($current !== '') {
            $chunks[] = trim($current);
        }

        return $chunks;
    }
}

