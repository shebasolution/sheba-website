<?php

namespace Tests\Feature;

use App\Models\NewsletterSubscriber;
use Tests\TestCase;

class NewsletterTest extends TestCase
{
    public function test_visitor_can_subscribe_to_newsletter(): void
    {
        $response = $this->postJson('/api/newsletter', [
            'email' => 'techdirector@enterprise.com',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
        ]);

        $this->assertDatabaseHas('newsletter_subscribers', [
            'email' => 'techdirector@enterprise.com',
        ]);
    }

    public function test_duplicate_subscription_handled_gracefully(): void
    {
        NewsletterSubscriber::create([
            'email' => 'existing@enterprise.com',
            'is_verified' => true,
        ]);

        $response = $this->postJson('/api/newsletter', [
            'email' => 'existing@enterprise.com',
        ]);

        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Thank you for subscribing to Sheba Tech Insights!',
        ]);
    }
}
