<?php

namespace Tests\Feature;

use App\Models\User;
use Tests\TestCase;

class AdminPagesTest extends TestCase
{
    protected User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::where('email', 'admin@shebasolution.com')->first();
    }

    public function test_all_admin_pages_return_200_and_render_inertia_component(): void
    {
        $pages = [
            '/admin/dashboard' => 'Admin/Dashboard',
            '/admin/leads' => 'Admin/Leads/Index',
            '/admin/services' => 'Admin/Services/Index',
            '/admin/portfolio' => 'Admin/Portfolio/Index',
            '/admin/blog' => 'Admin/Blog/Index',
            '/admin/pages' => 'Admin/Pages/Index',
            '/admin/testimonials' => 'Admin/Testimonials/Index',
            '/admin/clients' => 'Admin/Clients/Index',
            '/admin/media' => 'Admin/Media/Index',
            '/admin/faqs' => 'Admin/Faqs/Index',
            '/admin/subscribers' => 'Admin/Subscribers/Index',
            '/admin/users' => 'Admin/Users/Index',
            '/admin/activity-log' => 'Admin/ActivityLog/Index',
            '/admin/security' => 'Admin/Security/Index',
            '/admin/settings' => 'Admin/Settings/Index',
            '/admin/team' => 'Admin/Team/Index',
        ];

        foreach ($pages as $url => $component) {
            $response = $this->actingAs($this->admin)->get($url);
            $response->assertStatus(200, "Failed accessing $url");
            $response->assertInertia(fn ($page) => $page->component($component));
        }
    }
}
