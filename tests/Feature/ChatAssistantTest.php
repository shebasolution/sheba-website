<?php

namespace Tests\Feature;

use App\Models\AiKnowledgeSource;
use App\Models\Lead;
use App\Models\Product;
use App\Models\Setting;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class ChatAssistantTest extends TestCase
{
    public function test_chat_assistant_replies_to_visitor_message(): void
    {
        $response = $this->postJson('/api/chat/message', [
            'message' => 'What does Sheba Solutions do?',
        ]);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'success',
            'session_token',
            'reply',
            'sources',
            'show_lead_capture',
            'whatsapp_url',
        ]);
        $response->assertJson([
            'success' => true,
        ]);
    }

    public function test_chat_assistant_handles_multi_turn_follow_up_and_persists_session(): void
    {
        // Turn 1
        $turn1 = $this->postJson('/api/chat/message', [
            'message' => 'What does Sheba Solutions do?',
        ])->assertStatus(200);

        $token = $turn1->json('session_token');
        $this->assertNotEmpty($token);

        // Turn 2 (follow-up about ERP & Odoo)
        $turn2 = $this->postJson('/api/chat/message', [
            'session_token' => $token,
            'message' => 'Tell me more about ERP and Odoo.',
        ])->assertStatus(200);

        $this->assertStringContainsStringIgnoringCase('Odoo', $turn2->json('reply'));

        // Turn 3 (follow-up asking to develop a custom system)
        $turn3 = $this->postJson('/api/chat/message', [
            'session_token' => $token,
            'message' => 'Can you develop a custom system for my company?',
        ])->assertStatus(200);

        $this->assertTrue($turn3->json('show_lead_capture'));

        // Verify session restoration endpoint returns all 6 messages (3 visitor + 3 bot)
        $history = $this->getJson("/api/chat/session/{$token}")
            ->assertStatus(200)
            ->assertJson(['found' => true]);

        $this->assertCount(6, $history->json('messages'));
    }

    public function test_chat_assistant_captures_lead_when_email_provided(): void
    {
        $response = $this->postJson('/api/chat/message', [
            'message' => 'I need a custom system for my hospital.',
            'visitor_name' => 'Dr. Meron',
            'visitor_email' => 'meron@hospital.org',
            'visitor_phone' => '+251911223344',
        ]);

        $response->assertStatus(200);

        $this->assertDatabaseHas('leads', [
            'email' => 'meron@hospital.org',
            'type' => 'ai_chat',
            'source' => 'ai_chat',
        ]);

        $this->assertDatabaseHas('chat_sessions', [
            'visitor_email' => 'meron@hospital.org',
        ]);
    }

    public function test_chat_lead_submission_requires_consent_and_links_session(): void
    {
        $chatRes = $this->postJson('/api/chat/message', [
            'message' => 'Interested in Sheba Pharmacy',
        ])->assertStatus(200);

        $token = $chatRes->json('session_token');

        // Without consent should fail validation
        $this->postJson('/api/chat/lead', [
            'session_token' => $token,
            'name' => 'Selam Tesfaye',
            'company' => 'MedCare Ethiopia',
            'email' => 'selam@medcare.et',
            'phone' => '+251911556677',
            'interested_item' => 'Sheba Pharmacy',
            'project_description' => 'Need multi-branch pharmacy setup.',
            'consent_given' => false,
        ])->assertStatus(422);

        // With consent succeeds
        $this->postJson('/api/chat/lead', [
            'session_token' => $token,
            'name' => 'Selam Tesfaye',
            'company' => 'MedCare Ethiopia',
            'email' => 'selam@medcare.et',
            'phone' => '+251911556677',
            'interested_item' => 'Sheba Pharmacy',
            'project_description' => 'Need multi-branch pharmacy setup.',
            'consent_given' => true,
        ])->assertStatus(200)->assertJson(['success' => true]);

        $lead = Lead::where('email', 'selam@medcare.et')->first();
        $this->assertNotNull($lead);
        $this->assertEquals('ai_chat', $lead->source);
        $this->assertEquals('pending', $lead->follow_up_status);
        $this->assertTrue($lead->consent_given);
        $this->assertNotNull($lead->chat_session_id);
    }

    public function test_ai_never_retrieves_unpublished_or_unapproved_records(): void
    {
        Product::create([
            'slug' => 'secret-unreleased-app',
            'name' => 'Secret Unreleased Product XYZ',
            'tagline' => 'Internal draft',
            'description' => 'CONFIDENTIAL_UNPUBLISHED_MARKER should never appear.',
            'category' => 'Internal',
            'is_published' => false,
        ]);

        AiKnowledgeSource::create([
            'title' => 'Unapproved Draft Memo',
            'category' => 'internal',
            'content' => 'UNAPPROVED_SECRET_PHRASE_999 should never leak.',
            'is_approved' => false,
            'is_active' => true,
            'priority' => 100,
        ]);

        $res = $this->postJson('/api/chat/message', [
            'message' => 'Tell me about Secret Unreleased Product XYZ and UNAPPROVED_SECRET_PHRASE_999',
        ])->assertStatus(200);

        $reply = $res->json('reply');
        $this->assertStringNotContainsString('CONFIDENTIAL_UNPUBLISHED_MARKER', $reply);
        $this->assertStringNotContainsString('UNAPPROVED_SECRET_PHRASE_999', $reply);
    }

    public function test_ai_gracefully_handles_disabled_state_and_external_api_failures(): void
    {
        // External API failure gracefully falls back without failing the visitor request
        config(['services.claude.key' => 'sk-ant-test-invalid']);
        Setting::set('ai_provider', 'claude', 'ai');
        Http::fake([
            'api.anthropic.com/*' => Http::response(['error' => 'Service unavailable'], 503),
        ]);

        $fallbackRes = $this->postJson('/api/chat/message', [
            'message' => 'Tell me about Sheba Card / iCard.et',
        ])->assertStatus(200);

        $this->assertStringContainsStringIgnoringCase('Sheba Card', $fallbackRes->json('reply'));
        $this->assertDatabaseHas('chat_messages', ['is_error' => true]);

        // Disabled AI state returns 503 cleanly
        Setting::set('ai_assistant_enabled', '0', 'ai');
        $this->postJson('/api/chat/message', ['message' => 'Hello'])->assertStatus(503);
    }
}
