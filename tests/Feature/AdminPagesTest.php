<?php

namespace Tests\Feature;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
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
}
