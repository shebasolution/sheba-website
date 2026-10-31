<?php

namespace Tests\Feature;

use App\Models\Lead;
use App\Models\QuoteRequest;
use Tests\TestCase;

class QuoteWizardTest extends TestCase
{
    public function test_quote_wizard_calculates_and_stores_lead_and_quote(): void
    {
        $payload = [
            'project_type' => 'ERP Systems',
            'platforms' => ['Web Portal', 'Mobile App'],
            'features' => ['Inventory & Warehousing', 'Tax & Accounting', 'HR & Payroll'],
            'timeline_urgency' => 'normal',
            'name' => 'Sara Daniel',
            'email' => 'sara@bluenile.com',
            'phone' => '+251922334455',
            'company' => 'Blue Nile Distribution',
            'notes' => 'Need multi-branch POS support.',
        ];

        $response = $this->post('/quote', $payload);
        $response->assertSessionHas('success');

        $lead = Lead::where('email', 'sara@bluenile.com')->first();
        $this->assertNotNull($lead);
        $this->assertEquals('quote', $lead->type);

        $quote = QuoteRequest::where('lead_id', $lead->id)->first();
        $this->assertNotNull($quote);
        $this->assertGreaterThan(0, $quote->estimated_min_usd);
        $this->assertGreaterThan(0, $quote->estimated_min_etb);
        $this->assertEquals('ERP Systems', $quote->project_type);
    }
}
