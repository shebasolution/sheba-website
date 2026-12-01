<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\Page;
use App\Models\Setting;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class EssentialSystemSeeder extends Seeder
{
    /**
     * Seed only essential system roles, baseline configuration, core pages,
     * and standard Sheba corporate offerings—never demo users or sample leads.
     */
    public function run(): void
    {
        // 1. Core RBAC Roles
        foreach (['super_admin', 'admin', 'editor', 'sales'] as $roleName) {
            Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);
        }

        // 2. Baseline System Settings (preserve existing keys if already set)
        $appUrl = (string) config('app.url', 'https://shebasolution.com');
        $parsedHost = parse_url($appUrl, PHP_URL_HOST) ?: 'shebasolution.com';
        $appName = (string) config('app.name', 'Sheba Solutions');

        $defaults = [
            'company_name' => $appName,
            'company_tagline' => 'Intelligent software for growing businesses.',
            'contact_email' => config('services.company.email', 'contact@shebasolution.com'),
            'contact_phone' => config('services.company.phone', '+251 911 000 000'),
            'whatsapp_number' => config('services.whatsapp.number', '+251911000000'),
            'office_address' => 'Bole Sub-City, Addis Ababa, Ethiopia',
            'domain' => $parsedHost,
            'meta_title_default' => "{$appName} | Software Development, ERP & Digital Transformation",
            'meta_description_default' => "{$appName} builds custom software, web and mobile applications, ERP and Odoo implementations, and practical AI solutions.",
            'ai_assistant_enabled' => '1',
            'ai_system_prompt' => "You are Sheba AI, the helpful virtual business consultant for {$appName}. Answer questions accurately from verified company sources about our services, products, process, and contact details, and offer consultation follow-up when appropriate.",
            'primary_brand_color' => '#107f77',
            'primary_button_text_color' => '#ffffff',
            'default_theme' => 'system',
            'hero_typewriter_effect' => '1',
        ];

        foreach ($defaults as $key => $val) {
            Setting::firstOrCreate(
                ['key' => $key],
                ['value' => (string) $val, 'group' => 'general']
            );
        }

        // 3. Essential System Pages & Navigation Menu Containers
        $corePages = [
            ['slug' => 'home', 'title' => 'Home Page', 'subtitle' => 'Software Engineering & Digital Transformation', 'layout' => 'landing', 'sort_order' => 1],
            ['slug' => 'about', 'title' => 'About Us', 'subtitle' => 'Practical Technology Partner Built for Impact', 'layout' => 'default', 'sort_order' => 2],
            ['slug' => 'team', 'title' => 'Our Team', 'subtitle' => 'Engineering Leadership & Specialists', 'layout' => 'default', 'sort_order' => 3],
            ['slug' => 'services', 'title' => 'Services', 'subtitle' => 'Software & Digital Transformation Services', 'layout' => 'default', 'sort_order' => 4],
            ['slug' => 'products', 'title' => 'Products', 'subtitle' => 'Purpose-Built Software Systems', 'layout' => 'default', 'sort_order' => 5],
            ['slug' => 'portfolio', 'title' => 'Portfolio', 'subtitle' => 'Production Case Studies', 'layout' => 'default', 'sort_order' => 6],
            ['slug' => 'contact', 'title' => 'Contact Us', 'subtitle' => 'Start a Project Conversation', 'layout' => 'default', 'sort_order' => 7],
        ];

        foreach ($corePages as $pageData) {
            Page::firstOrCreate(
                ['slug' => $pageData['slug']],
                array_merge($pageData, [
                    'is_published' => true,
                    'is_system' => true,
                ])
            );
        }

        Menu::firstOrCreate(['location' => 'header'], ['name' => 'Main Header Navigation']);
        Menu::firstOrCreate(['location' => 'footer'], ['name' => 'Footer Navigation']);

        // 4. Corporate Services, Official Products, Visual Page Blocks & Grounded AI Knowledge
        $this->call([
            CorporateEnhancementSeeder::class,
        ]);
    }
}

