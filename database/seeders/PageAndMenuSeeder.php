<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use Illuminate\Database\Seeder;

class PageAndMenuSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Seed Core Website Pages
        $pages = [
            [
                'title' => 'Home Page',
                'slug' => 'home',
                'subtitle' => 'Intelligent Software & Digital Systems for Growing Enterprises',
                'layout' => 'landing',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Sheba Solutions | Intelligent Software & Digital Systems',
                'meta_description' => 'Bespoke software platforms, enterprise ERPs, and autonomous Agentic AI workflows tailored for high-growth enterprises.',
                'sort_order' => 1,
            ],
            [
                'title' => 'Services & Capabilities',
                'slug' => 'services',
                'subtitle' => 'End-to-End Enterprise Engineering & Digital Transformation',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Enterprise Services & Engineering - Sheba Solutions',
                'meta_description' => 'Explore Sheba Solutions service offerings: ERP Systems, Custom Software, AI Engineering, Cyber Security, and Data Analytics.',
                'sort_order' => 2,
            ],
            [
                'title' => 'Portfolio & Case Studies',
                'slug' => 'portfolio',
                'subtitle' => 'Verified Impact Across Healthcare, Education, Fitness, and Retail',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Portfolio & Client Case Studies - Sheba Solutions',
                'meta_description' => 'Explore delivered software products including Sheba Pharmacy, Sheba School, Sheba Gym, and bespoke enterprise platforms.',
                'sort_order' => 3,
            ],
            [
                'title' => 'About Sheba Solutions',
                'slug' => 'about',
                'subtitle' => 'Architecting High-Resilience Software for Modern African Enterprises',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'About Us & Leadership - Sheba Solutions',
                'meta_description' => 'Learn about our engineering philosophy, mission, values, and world-class technical team.',
                'sort_order' => 4,
            ],
            [
                'title' => 'Blog & Technology Insights',
                'slug' => 'blog',
                'subtitle' => 'Architectural Deep-Dives, Security Briefings, and AI Research',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Blog & Technical Articles - Sheba Solutions',
                'meta_description' => 'Read our latest perspectives on Agentic AI, ERP deployment strategies, and Zero-Trust cyber security.',
                'sort_order' => 5,
            ],
            [
                'title' => 'Careers & Engineering Culture',
                'slug' => 'careers',
                'subtitle' => 'Join East Africa\'s Leading Systems Architecture & AI Engineering Team',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Careers at Sheba Solutions - Join the Team',
                'meta_description' => 'Open positions for full-stack developers, AI engineers, and security researchers.',
                'sort_order' => 6,
            ],
            [
                'title' => 'Contact & Consultation',
                'slug' => 'contact',
                'subtitle' => 'Initiate Discovery for Your Next Mission-Critical Platform',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Contact Sheba Solutions - Start a Conversation',
                'meta_description' => 'Reach out to schedule a technical discovery call, request a demo, or discuss enterprise requirements.',
                'sort_order' => 7,
            ],
            [
                'title' => 'Project Cost Estimator',
                'slug' => 'quote',
                'subtitle' => 'Instant Algorithmic Project Scope & Budget Estimation',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Interactive Project Cost Estimator - Sheba Solutions',
                'meta_description' => 'Calculate estimated software engineering cost and timeline in USD and ETB.',
                'sort_order' => 8,
            ],
            [
                'title' => 'Privacy Policy',
                'slug' => 'privacy',
                'subtitle' => 'Enterprise Data Privacy & Security Commitments',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => false,
                'meta_title' => 'Privacy Policy - Sheba Solutions',
                'meta_description' => 'Our commitment to data protection, Zero-Trust privacy standards, and regulatory compliance.',
                'sort_order' => 9,
            ],
            [
                'title' => 'Terms of Service',
                'slug' => 'terms',
                'subtitle' => 'Commercial Engagement & Software Licensing Standards',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => false,
                'meta_title' => 'Terms of Service - Sheba Solutions',
                'meta_description' => 'Contractual terms, code ownership agreements, and service level assurances.',
                'sort_order' => 10,
            ],
            [
                'title' => 'Cookie & Analytics Policy',
                'slug' => 'cookies',
                'subtitle' => 'Transparency Regarding Browser Storage and Cookies',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => false,
                'meta_title' => 'Cookie Policy - Sheba Solutions',
                'meta_description' => 'Information on our consent-gated telemetry and analytics cookies.',
                'sort_order' => 11,
            ],
        ];

        foreach ($pages as $p) {
            Page::updateOrCreate(['slug' => $p['slug']], $p);
        }

        // 2. Seed Navigation Menus
        $headerMenu = Menu::updateOrCreate(
            ['location' => 'header'],
            ['name' => 'Main Header Navigation']
        );

        $headerItems = [
            ['label' => 'Services', 'url' => '/services', 'badge' => '7 Lines', 'sort_order' => 1],
            ['label' => 'Portfolio', 'url' => '/portfolio', 'badge' => 'Case Studies', 'sort_order' => 2],
            ['label' => 'About Us', 'url' => '/about', 'badge' => null, 'sort_order' => 3],
            ['label' => 'Insights', 'url' => '/blog', 'badge' => null, 'sort_order' => 4],
            ['label' => 'Careers', 'url' => '/careers', 'badge' => 'Hiring', 'sort_order' => 5],
            ['label' => 'Contact', 'url' => '/contact', 'badge' => null, 'sort_order' => 6],
            ['label' => 'Cost Estimator', 'url' => '/quote', 'badge' => 'Instant Quote', 'sort_order' => 7],
        ];

        foreach ($headerItems as $item) {
            MenuItem::updateOrCreate(
                ['menu_id' => $headerMenu->id, 'label' => $item['label']],
                array_merge($item, ['is_active' => true, 'target' => '_self'])
            );
        }

        $footerServices = Menu::updateOrCreate(
            ['location' => 'footer_services'],
            ['name' => 'Footer: Engineering Services']
        );

        $footerServiceItems = [
            ['label' => 'Sheba ERP Systems', 'url' => '/services/erp-systems', 'sort_order' => 1],
            ['label' => 'Custom Software Solutions', 'url' => '/services/custom-software-solutions', 'sort_order' => 2],
            ['label' => 'Enterprise AI Engineering', 'url' => '/services/ai-engineering', 'sort_order' => 3],
            ['label' => 'Agentic AI Solutions', 'url' => '/services/agentic-ai-solutions', 'sort_order' => 4],
            ['label' => 'Cyber Security Audits', 'url' => '/services/cyber-security', 'sort_order' => 5],
            ['label' => 'Data Analytics & BI', 'url' => '/services/data-analytics', 'sort_order' => 6],
        ];

        foreach ($footerServiceItems as $item) {
            MenuItem::updateOrCreate(
                ['menu_id' => $footerServices->id, 'label' => $item['label']],
                array_merge($item, ['is_active' => true, 'target' => '_self'])
            );
        }

        $footerCompany = Menu::updateOrCreate(
            ['location' => 'footer_company'],
            ['name' => 'Footer: Company & Culture']
        );

        $footerCompanyItems = [
            ['label' => 'About Sheba Solutions', 'url' => '/about', 'sort_order' => 1],
            ['label' => 'Client Portfolio', 'url' => '/portfolio', 'sort_order' => 2],
            ['label' => 'Engineering Leadership', 'url' => '/about#team', 'sort_order' => 3],
            ['label' => 'Careers & Culture', 'url' => '/careers', 'sort_order' => 4],
            ['label' => 'Technical Discovery Call', 'url' => '/contact', 'sort_order' => 5],
            ['label' => 'Interactive Quote Calculator', 'url' => '/quote', 'sort_order' => 6],
        ];

        foreach ($footerCompanyItems as $item) {
            MenuItem::updateOrCreate(
                ['menu_id' => $footerCompany->id, 'label' => $item['label']],
                array_merge($item, ['is_active' => true, 'target' => '_self'])
            );
        }

        $footerLegal = Menu::updateOrCreate(
            ['location' => 'footer_legal'],
            ['name' => 'Footer: Legal & Trust']
        );

        $footerLegalItems = [
            ['label' => 'Privacy Policy', 'url' => '/privacy', 'sort_order' => 1],
            ['label' => 'Terms of Service', 'url' => '/terms', 'sort_order' => 2],
            ['label' => 'Cookie Settings', 'url' => '/cookies', 'sort_order' => 3],
        ];

        foreach ($footerLegalItems as $item) {
            MenuItem::updateOrCreate(
                ['menu_id' => $footerLegal->id, 'label' => $item['label']],
                array_merge($item, ['is_active' => true, 'target' => '_self'])
            );
        }
    }
}
