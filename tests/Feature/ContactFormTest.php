<?php

namespace Tests\Feature;

use Tests\TestCase;

class ContactFormTest extends TestCase
{
    public function test_contact_form_submits_lead_successfully(): void
    {
        $payload = [
            'name' => 'Abebe Bikila',
            'email' => 'abebe@example.com',
            'phone' => '+251911998877',
            'company' => 'National Coffee Exporters',
            'service_interested' => 'ERP Systems',
            'budget_range' => '$10,000 - $25,000',
            'message' => 'We are looking to implement Sheba ERP for our 3 warehouses.',
        ];

        $response = $this->post('/contact', $payload);
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('leads', [
            'email' => 'abebe@example.com',
            'company' => 'National Coffee Exporters',
            'type' => 'contact',
            'status' => 'new',
        ]);
    }

    public function test_contact_form_rejects_bots_with_honeypot(): void
    {
        $payload = [
            'name' => 'Spam Bot',
            'email' => 'spambot@example.com',
            'message' => 'Spam content',
            'website_url_hp' => 'http://spam.ru', // honeypot triggered
        ];

        $response = $this->post('/contact', $payload);

        // Honeypot should silently redirect without saving to DB
        $this->assertDatabaseMissing('leads', [
            'email' => 'spambot@example.com',
        ]);
    }
}
