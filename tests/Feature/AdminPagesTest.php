<?php

namespace Tests\Feature;

use App\Models\Client;
use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Http\UploadedFile;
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
            '/admin/ai-assistant' => 'Admin/AiAssistant/Index',
            '/admin/products' => 'Admin/Products/Index',
            '/admin/announcements' => 'Admin/Announcements/Index',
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

    public function test_admin_can_manage_pages_and_menus(): void
    {
        // 1. Create custom page
        $createPageResponse = $this->actingAs($this->admin)->post('/admin/pages', [
            'title' => 'Test Solutions Page',
            'slug' => 'test-solutions-page',
            'subtitle' => 'Testing custom page creation',
            'content' => 'Sample body content for testing.',
            'layout' => 'default',
            'is_published' => true,
        ]);
        $createPageResponse->assertRedirect();
        $this->assertDatabaseHas('pages', ['slug' => 'test-solutions-page']);

        $page = Page::where('slug', 'test-solutions-page')->first();

        // 2. Update custom page
        $updatePageResponse = $this->actingAs($this->admin)->put("/admin/pages/page/{$page->id}", [
            'title' => 'Updated Solutions Page',
            'slug' => 'test-solutions-page',
            'subtitle' => 'Updated subtitle',
            'is_published' => true,
        ]);
        $updatePageResponse->assertRedirect();
        $this->assertDatabaseHas('pages', ['title' => 'Updated Solutions Page']);

        // 3. System page cannot be deleted
        $systemPage = Page::firstOrCreate(
            ['slug' => 'home'],
            ['title' => 'Home Page', 'is_system' => true, 'is_published' => true]
        );
        $deleteSystemResponse = $this->actingAs($this->admin)->delete("/admin/pages/page/{$systemPage->id}");
        $deleteSystemResponse->assertSessionHas('error');
        $this->assertDatabaseHas('pages', ['slug' => 'home']);

        // 4. Custom page can be deleted
        $deleteResponse = $this->actingAs($this->admin)->delete("/admin/pages/page/{$page->id}");
        $deleteResponse->assertRedirect();
        $this->assertDatabaseMissing('pages', ['id' => $page->id]);

        // 5. Add and delete menu item
        $menu = Menu::firstOrCreate(
            ['location' => 'header'],
            ['name' => 'Main Header Navigation']
        );
        $createMenuResponse = $this->actingAs($this->admin)->post("/admin/menus/{$menu->id}/items", [
            'label' => 'Special Test Link',
            'url' => '/special-test',
            'target' => '_self',
            'badge' => 'Hot',
            'sort_order' => 99,
            'is_active' => true,
        ]);
        $createMenuResponse->assertRedirect();
        $this->assertDatabaseHas('menu_items', ['label' => 'Special Test Link']);

        $item = MenuItem::where('label', 'Special Test Link')->first();
        $deleteItemResponse = $this->actingAs($this->admin)->delete("/admin/menus/items/{$item->id}");
        $deleteItemResponse->assertRedirect();
        $this->assertDatabaseMissing('menu_items', ['id' => $item->id]);
    }

    public function test_admin_can_add_edit_and_upload_client_logo(): void
    {
        $fakeLogo = UploadedFile::fake()->image('client_partner_logo.png');

        // 1. Create client with logo
        $response = $this->actingAs($this->admin)->post('/admin/clients', [
            'name' => 'Acme Technologies',
            'industry' => 'Cloud & DevOps',
            'website_url' => 'https://acme.example.com',
            'is_featured' => true,
            'logo' => $fakeLogo,
        ]);
        $response->assertRedirect();
        $this->assertDatabaseHas('clients', ['name' => 'Acme Technologies']);

        $client = Client::where('name', 'Acme Technologies')->first();
        $this->assertNotNull($client->logo_url);
        $this->assertStringContainsString('/uploads/clients/', $client->logo_url);

        // 2. Edit client details and update logo
        $newLogo = UploadedFile::fake()->image('updated_logo.png');
        $updateResponse = $this->actingAs($this->admin)->post("/admin/clients/{$client->id}", [
            'name' => 'Acme Technologies Global',
            'industry' => 'Enterprise Cloud & DevOps',
            'website_url' => 'https://global.acme.example.com',
            'is_featured' => true,
            'logo' => $newLogo,
        ]);
        $updateResponse->assertRedirect();
        $this->assertDatabaseHas('clients', ['name' => 'Acme Technologies Global']);

        // 3. Delete client
        $deleteResponse = $this->actingAs($this->admin)->delete("/admin/clients/{$client->id}");
        $deleteResponse->assertRedirect();
        $this->assertDatabaseMissing('clients', ['id' => $client->id]);
    }

    public function test_admin_can_manage_products_announcements_and_ai_assistant(): void
    {
        $fakeImg = UploadedFile::fake()->image('sheba_product.png');

        // 1. Create Product with image
        $this->actingAs($this->admin)->post('/admin/products', [
            'name' => 'Sheba Inventory Pro',
            'category' => 'Enterprise',
            'tagline' => 'Inventory automation module',
            'description' => 'Tracks stock movements cleanly.',
            'is_featured' => true,
            'is_published' => true,
            'image' => $fakeImg,
        ])->assertRedirect();
        $this->assertDatabaseHas('products', ['name' => 'Sheba Inventory Pro']);

        // 2. Create Announcement
        $this->actingAs($this->admin)->post('/admin/announcements', [
            'title' => 'New Odoo Localization Release',
            'summary' => 'Updated reporting module now available.',
            'badge' => 'New',
            'is_published' => true,
        ])->assertRedirect();
        $this->assertDatabaseHas('announcements', ['title' => 'New Odoo Localization Release']);

        // 3. Manage AI Settings & Knowledge Source (verify no secret leaks)
        $aiPage = $this->actingAs($this->admin)->get('/admin/ai-assistant');
        $aiPage->assertStatus(200);
        $aiPage->assertDontSee('CLAUDE_API_KEY=');

        $this->actingAs($this->admin)->post('/admin/ai-assistant/knowledge', [
            'title' => 'Enterprise SLA Standard',
            'category' => 'policy',
            'content' => 'Sheba Solutions provides dedicated post-launch support plans.',
            'keywords_input' => 'support, sla, maintenance',
            'priority' => 10,
            'is_approved' => true,
            'is_active' => true,
        ])->assertRedirect();
        $this->assertDatabaseHas('ai_knowledge_sources', ['title' => 'Enterprise SLA Standard']);
    }

    public function test_admin_can_add_edit_upload_photo_and_delete_team_member(): void
    {
        $fakePhoto = UploadedFile::fake()->image('member_portrait.jpg');

        // 1. Create team member with photo
        $this->actingAs($this->admin)->post('/admin/team', [
            'name' => 'Selamawit Bekele',
            'role' => 'Principal Software Architect',
            'bio' => 'Leads enterprise backend and distributed systems engineering.',
            'is_active' => true,
            'photo' => $fakePhoto,
        ])->assertRedirect();

        $this->assertDatabaseHas('team_members', [
            'name' => 'Selamawit Bekele',
            'role' => 'Principal Software Architect',
        ]);

        $member = TeamMember::where('name', 'Selamawit Bekele')->first();
        $this->assertNotNull($member->photo_url);
        $this->assertStringContainsString('/uploads/team/', $member->photo_url);
        $this->assertFileExists(public_path(ltrim($member->photo_url, '/')));

        // 2. Verify active member appears on public /team page
        $this->get('/team')
            ->assertStatus(200)
            ->assertInertia(fn ($page) => $page
                ->component('Public/Team')
                ->where('team', fn ($team) => collect($team)->contains('name', 'Selamawit Bekele'))
            );

        // 3. Edit team member (update role, bio, hide from public)
        $newPhoto = UploadedFile::fake()->image('updated_portrait.png');
        $oldPhotoPath = public_path(ltrim($member->photo_url, '/'));

        $this->actingAs($this->admin)->post("/admin/team/{$member->id}", [
            'name' => 'Selamawit Bekele',
            'role' => 'VP of Engineering',
            'bio' => 'Oversees architecture, Odoo delivery, and AI systems.',
            'is_active' => false,
            'photo' => $newPhoto,
        ])->assertRedirect();

        $member->refresh();
        $this->assertSame('VP of Engineering', $member->role);
        $this->assertFalse($member->is_active);
        $this->assertFileDoesNotExist($oldPhotoPath);
        $this->assertFileExists(public_path(ltrim($member->photo_url, '/')));

        // 4. Verify hidden member does not appear on public /team page
        $this->get('/team')
            ->assertStatus(200)
            ->assertInertia(fn ($page) => $page
                ->component('Public/Team')
                ->where('team', fn ($team) => ! collect($team)->contains('name', 'Selamawit Bekele'))
            );

        // 5. Delete team member and ensure uploaded photo is deleted
        $newPhotoPath = public_path(ltrim($member->photo_url, '/'));
        $this->actingAs($this->admin)->delete("/admin/team/{$member->id}")->assertRedirect();
        $this->assertDatabaseMissing('team_members', ['id' => $member->id]);
        $this->assertFileDoesNotExist($newPhotoPath);
    }
}
