<?php

namespace Tests\Feature;

use Tests\TestCase;

class ChatAssistantTest extends TestCase
{
    public function test_chat_assistant_replies_to_visitor_message(): void
    {
        $response = $this->postJson('/api/chat/message', [
            'message' => 'How much does an ERP system cost?',
        ]);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'success',
            'session_token',
            'reply',
            'whatsapp_url',
        ]);
        $response->assertJson([
            'success' => true,
        ]);
    }

    public function test_chat_assistant_captures_lead_when_email_provided(): void
    {
        $response = $this->postJson('/api/chat/message', [
            'message' => 'I need an agentic AI solution for my hospital.',
            'visitor_name' => 'Dr. Meron',
            'visitor_email' => 'meron@hospital.org',
            'visitor_phone' => '+251911223344',
        ]);

        $response->assertStatus(200);

        $this->assertDatabaseHas('leads', [
            'email' => 'meron@hospital.org',
            'type' => 'ai_chat',
        ]);

        $this->assertDatabaseHas('chat_sessions', [
            'visitor_email' => 'meron@hospital.org',
        ]);
    }
}
