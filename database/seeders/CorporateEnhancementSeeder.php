<?php

namespace Database\Seeders;

use App\Models\AiKnowledgeSource;
use App\Models\Page;
use App\Models\PageBlock;
use App\Models\Product;
use App\Models\Service;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class CorporateEnhancementSeeder extends Seeder
{
    /**
     * Safely sync the redesigned corporate services, 7 official products,
     * editable CMS blocks, AI knowledge sources, and corporate settings
     * without destroying existing database records.
     */
    public function run(): void
    {
        // 1. Align the 6 Primary Corporate Services (preserving existing slugs like erp-systems)
        $primaryServices = [
            [
                'slug' => 'custom-software-solutions',
                'name' => 'Custom Software Development',
                'tagline' => 'Tailored software systems engineered around your exact operational workflows.',
                'description' => 'We design and engineer custom enterprise software built to match how your business actually operates. From internal operations platforms to customer-facing portals, every system is structured for security, maintainability, and full client ownership.',
                'icon' => 'Code2',
                'illustration_type' => 'code',
                'features' => [
                    ['title' => 'Workflow-Driven Architecture', 'description' => 'Software modeled around your organization\'s approval chains, rules, and reporting needs.'],
                    ['title' => 'Maintainable Clean Codebase', 'description' => 'Modular, well-documented architecture with automated testing and straightforward handoff.'],
                    ['title' => 'Role-Based Access & Security', 'description' => 'Granular user permissions, audit logging, and secure authentication built in by default.'],
                    ['title' => 'Flexible Hosting Options', 'description' => 'Deployable on cloud infrastructure, local VPS, or on-premise enterprise servers.'],
                ],
                'faqs' => [
                    ['question' => 'Do we own the source code of custom software you build?', 'answer' => 'Yes. Upon project completion, you receive full ownership of the codebase, database schema, and deployment documentation.'],
                ],
                'tech_stack' => ['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'MySQL'],
                'sort_order' => 1,
                'is_active' => true,
                'meta_title' => 'Custom Software Development - Sheba Solutions',
                'meta_description' => 'Bespoke software development designed for growing businesses and enterprise organizations.',
            ],
            [
                'slug' => 'web-and-mobile-development',
                'name' => 'Web and Mobile Application Development',
                'tagline' => 'Responsive web platforms and mobile applications built for modern users.',
                'description' => 'We build fast, accessible web portals and cross-platform mobile applications that connect your teams, partners, and customers. Designed for clarity on desktop and reliability on mobile networks.',
                'icon' => 'Smartphone',
                'illustration_type' => 'mobile',
                'features' => [
                    ['title' => 'Modern Web Portals & SPAs', 'description' => 'Fast-loading corporate portals, customer dashboards, and service platforms.'],
                    ['title' => 'Cross-Platform Mobile Apps', 'description' => 'Consistent iOS and Android experiences connected securely to unified backend APIs.'],
                    ['title' => 'Responsive UX & Accessibility', 'description' => 'Thoughtful interfaces tested across phones, tablets, and desktop screens.'],
                    ['title' => 'Local & International Payment Integration', 'description' => 'Support for regional digital wallets and international payment gateways where required.'],
                ],
                'faqs' => [
                    ['question' => 'Can you build both our web dashboard and mobile app from one backend?', 'answer' => 'Yes. We architect unified API-backed platforms where your web portal and mobile apps share synchronized real-time data.'],
                ],
                'tech_stack' => ['React', 'TypeScript', 'Flutter', 'Laravel', 'Tailwind CSS'],
                'sort_order' => 2,
                'is_active' => true,
                'meta_title' => 'Web and Mobile Application Development - Sheba Solutions',
                'meta_description' => 'Responsive web applications and mobile solutions engineered for businesses and organizations.',
            ],
            [
                'slug' => 'erp-systems',
                'name' => 'ERP and Odoo Implementation',
                'tagline' => 'Integrated enterprise resource planning, Odoo customization, and core process automation.',
                'description' => 'Unify finance, inventory, procurement, sales, HR, and branch operations inside a single dependable system. We implement both custom-built Sheba ERP modules and tailored Odoo deployments adapted to regional business and tax workflows.',
                'icon' => 'Layers',
                'illustration_type' => 'erp',
                'features' => [
                    ['title' => 'Odoo Implementation & Custom Modules', 'description' => 'Configuration, localization, custom module development, and workflow adaptation on Odoo.'],
                    ['title' => 'Inventory, Procurement & Multi-Branch POS', 'description' => 'Unified stock visibility across warehouses, branches, and point-of-sale counters.'],
                    ['title' => 'Accounting, Finance & HR Payroll', 'description' => 'Structured ledgers, invoicing, tax reporting, and employee payroll management.'],
                    ['title' => 'Data Migration & Staff Onboarding', 'description' => 'Clean transition from spreadsheets or legacy tools with structured team training.'],
                ],
                'faqs' => [
                    ['question' => 'Do you customize Odoo for Ethiopian and regional business workflows?', 'answer' => 'Yes. We configure and extend Odoo and custom ERP systems to match local accounting rules, inventory practices, and reporting requirements.'],
                    ['question' => 'Can ERP systems run on cloud or local servers?', 'answer' => 'Yes. We support both cloud hosting and on-premise server installations with scheduled backup workflows.'],
                ],
                'tech_stack' => ['Odoo', 'Python', 'Laravel', 'PostgreSQL', 'MariaDB', 'React'],
                'sort_order' => 3,
                'is_active' => true,
                'meta_title' => 'ERP and Odoo Implementation - Sheba Solutions',
                'meta_description' => 'Enterprise ERP and Odoo implementation, customization, and business automation services.',
            ],
            [
                'slug' => 'ai-engineering',
                'name' => 'AI Solutions and Business Automation',
                'tagline' => 'Practical artificial intelligence assistants, knowledge search, and workflow automation.',
                'description' => 'We help organizations apply AI responsibly to save time and improve service delivery. From source-grounded business assistants and document intelligence to automated routine workflows, our AI systems prioritize accuracy and data privacy.',
                'icon' => 'BrainCircuit',
                'illustration_type' => 'neural',
                'features' => [
                    ['title' => 'Source-Grounded Knowledge Assistants', 'description' => 'AI assistants that answer customer and staff questions strictly from approved company records.'],
                    ['title' => 'Workflow & Process Automation', 'description' => 'Automate repetitive triage, inquiry routing, document summarization, and notifications.'],
                    ['title' => 'Private & Access-Controlled Retrieval', 'description' => 'Strict separation between public information and private internal records.'],
                    ['title' => 'Human-in-the-Loop Escalation', 'description' => 'Seamless handoff from automated assistants to your team when personal consultation is needed.'],
                ],
                'faqs' => [
                    ['question' => 'How do you keep AI responses accurate and safe with our company data?', 'answer' => 'We use retrieval-augmented generation (RAG) anchored to explicitly approved content and enforce strict access controls so private records are never exposed.'],
                ],
                'tech_stack' => ['RAG Architecture', 'Claude API', 'OpenAI API', 'Python', 'Laravel'],
                'sort_order' => 4,
                'is_active' => true,
                'meta_title' => 'AI Solutions and Business Automation - Sheba Solutions',
                'meta_description' => 'Source-grounded AI assistants, document intelligence, and practical business automation.',
            ],
            [
                'slug' => 'digital-transformation-consulting',
                'name' => 'Digital Transformation Consulting',
                'tagline' => 'Strategic technology roadmaps that align software investments with business outcomes.',
                'description' => 'Digital transformation succeeds when technology solves real operational challenges rather than adding complexity. We audit existing processes, identify high-impact digitization opportunities, and guide your organization through phased implementation.',
                'icon' => 'Compass',
                'illustration_type' => 'consulting',
                'features' => [
                    ['title' => 'Operational & Process Audits', 'description' => 'Clear assessment of manual bottlenecks, spreadsheet dependencies, and system gaps.'],
                    ['title' => 'Architecture & Solution Blueprinting', 'description' => 'Practical build-vs-buy guidance and phased implementation planning.'],
                    ['title' => 'Security & Governance Advisory', 'description' => 'Guidance on access controls, backup resilience, and reliable infrastructure practices.'],
                    ['title' => 'Change Management & Adoption', 'description' => 'Structured rollout plans that ensure staff confidently adopt new digital tools.'],
                ],
                'faqs' => [
                    ['question' => 'Can you advise us before we commit to building a full system?', 'answer' => 'Yes. Discovery and digital transformation consulting help clarify requirements, priorities, and architecture before development begins.'],
                ],
                'tech_stack' => ['System Architecture', 'Process Mapping', 'Security Hardening', 'Cloud Strategy'],
                'sort_order' => 5,
                'is_active' => true,
                'meta_title' => 'Digital Transformation Consulting - Sheba Solutions',
                'meta_description' => 'Practical digital transformation strategy, technology roadmaps, and operational modernization.',
            ],
            [
                'slug' => 'system-integration',
                'name' => 'System Integration and Business Solutions',
                'tagline' => 'Connect disconnected tools, APIs, payment gateways, and reporting platforms.',
                'description' => 'When accounting, sales, inventory, CRM, and communication tools live in separate silos, teams lose time to manual re-entry. We engineer dependable integrations, API bridges, and unified business dashboards so your systems work together seamlessly.',
                'icon' => 'Network',
                'illustration_type' => 'integration',
                'features' => [
                    ['title' => 'API & Middleware Engineering', 'description' => 'Reliable REST and webhook integrations connecting internal platforms and third-party services.'],
                    ['title' => 'Payment & Messaging Gateways', 'description' => 'Integration with local mobile money, banking APIs, SMS gateways, and email dispatch.'],
                    ['title' => 'Hardware & Device Integration', 'description' => 'Support for barcode scanners, thermal receipt printers, and RFID/biometric access terminals.'],
                    ['title' => 'Unified Reporting & Data Sync', 'description' => 'Consolidated dashboards synchronizing operational data across branches and departments.'],
                ],
                'faqs' => [
                    ['question' => 'Can you integrate new tools with our existing software or ERP?', 'answer' => 'Yes. We design clean APIs and synchronization pipelines that connect modern modules with your existing systems without disrupting daily operations.'],
                ],
                'tech_stack' => ['REST APIs', 'Webhooks', 'Laravel Queues', 'Redis', 'SQL Sync'],
                'sort_order' => 6,
                'is_active' => true,
                'meta_title' => 'System Integration and Business Solutions - Sheba Solutions',
                'meta_description' => 'API development, third-party integrations, and unified business software solutions.',
            ],
        ];

        foreach ($primaryServices as $srv) {
            Service::updateOrCreate(['slug' => $srv['slug']], $srv);
        }

        // Push secondary legacy services down in sort order without deleting them (preserves URLs & tests)
        $secondarySlugs = ['agentic-ai-solutions', 'cyber-security', 'data-analytics', 'digital-marketing'];
        foreach ($secondarySlugs as $idx => $slug) {
            Service::where('slug', $slug)->update(['sort_order' => 10 + $idx]);
        }

        // 2. Seed Verified Official Products
        $products = [
            [
                'slug' => 'sheba-card',
                'name' => 'Sheba Card / iCard.et',
                'tagline' => 'Smart digital business cards & instant interactive networking profiles.',
                'description' => 'Sheba Card (iCard.et) modernizes business networking by replacing disposable paper cards with customizable digital mini-profiles. Professionals and corporate teams can share contact details, websites, portfolios, and social links instantly via a personal link, QR code, or NFC tap.',
                'category' => 'Digital Identity & Networking',
                'image_url' => null,
                'features' => [
                    ['title' => 'Customizable Digital Profile', 'description' => 'Clean mobile-friendly profile displaying role, company details, direct call, email, and social channels.'],
                    ['title' => 'Instant QR & NFC Sharing', 'description' => 'Share contact details seamlessly with a smartphone tap or QR scan—no app download required for recipients.'],
                    ['title' => 'One-Tap Contact Save', 'description' => 'Visitors can save your vCard contact directly into their phone address book in seconds.'],
                    ['title' => 'Always Up-to-Date Details', 'description' => 'Update phone numbers, job titles, or links anytime without reprinting physical cards.'],
                ],
                'highlights' => ['NFC & QR Ready', 'Mobile-First Profile', 'Corporate & Individual Use'],
                'external_url' => 'https://icard.et',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 1,
                'meta_title' => 'Sheba Card / iCard.et - Smart Digital Business Card',
                'meta_description' => 'Shareable digital business profiles with QR code and NFC smart card support by Sheba Solutions.',
            ],
            [
                'slug' => 'sheba-salon',
                'name' => 'Sheba Salon',
                'tagline' => 'Appointment scheduling, stylist management, and retail billing for beauty salons.',
                'description' => 'Built for beauty salons, spas, and wellness studios, Sheba Salon organizes online appointment bookings, stylist seat calendars, service packages, retail beauty stock, and automated commission tracking in one clean platform.',
                'category' => 'Beauty & Wellness',
                'image_url' => null,
                'features' => [
                    ['title' => 'Online Appointment Booking', 'description' => 'Allow clients to choose services, preferred stylists, and available time slots smoothly.'],
                    ['title' => 'Stylist Schedules & Commissions', 'description' => 'Track daily stylist assignments and calculate transparent service and retail commissions.'],
                    ['title' => 'Automated SMS Reminders', 'description' => 'Reduce missed appointments with timely booking confirmations and reminders.'],
                    ['title' => 'Product Retail Inventory', 'description' => 'Manage beauty product sales alongside salon treatments with unified counter billing.'],
                ],
                'highlights' => ['24/7 Booking', 'Commission Tracking', 'Retail Stock Sync'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 2,
                'meta_title' => 'Sheba Salon - Salon Booking & Management System',
                'meta_description' => 'Appointment booking, stylist scheduling, inventory, and commission tracking for beauty salons.',
            ],
            [
                'slug' => 'sheba-school',
                'name' => 'Sheba School',
                'tagline' => 'Integrated school management, academic records, attendance, and parent communication.',
                'description' => 'Sheba School equips primary schools, high schools, and academies with an end-to-end digital system covering student information, gradebooks, daily attendance, SMS parent notifications, and tuition fee billing.',
                'category' => 'Education & Academia',
                'image_url' => null,
                'features' => [
                    ['title' => 'Student Information & Enrollment', 'description' => 'Centralized academic profiles, class sections, and student history across terms.'],
                    ['title' => 'Automated Gradebooks & Report Cards', 'description' => 'Weighted exam and continuous assessment grading with clean printable transcripts.'],
                    ['title' => 'Parent Portal & SMS Alerts', 'description' => 'Keep families informed with attendance updates, announcements, and academic progress.'],
                    ['title' => 'Tuition Fee Tracking & Receipting', 'description' => 'Structured fee schedules, payment verification, and digital receipts for finance teams.'],
                ],
                'highlights' => ['Student & Parent Portal', 'Gradebooks', 'Tuition Billing'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 3,
                'meta_title' => 'Sheba School - School & Academy Management System',
                'meta_description' => 'Complete school management software for student records, grades, attendance, SMS alerts, and tuition billing.',
            ],
            [
                'slug' => 'sheba-pharmacy',
                'name' => 'Sheba Pharmacy',
                'tagline' => 'Intelligent dispensary POS, batch expiry control, and multi-branch pharmacy inventory.',
                'description' => 'Sheba Pharmacy helps retail pharmacies and healthcare dispensaries eliminate stock leakage and speed up counter service through barcode POS, batch and expiry tracking (FEFO), supplier purchasing, and daily financial reconciliation.',
                'category' => 'Healthcare & Dispensary',
                'image_url' => null,
                'features' => [
                    ['title' => 'Batch & Expiry (FEFO) Tracking', 'description' => 'Proactive expiration alerts and First-Expired-First-Out stock rotation to reduce waste.'],
                    ['title' => 'Fast Barcode Counter POS', 'description' => 'Quick prescription and OTC checkout supporting cash and digital wallet payments.'],
                    ['title' => 'Multi-Branch Stock Visibility', 'description' => 'Monitor inventory levels, transfers, and re-order points across all pharmacy locations.'],
                    ['title' => 'Shift Reconciliation & Audits', 'description' => 'Accurate cashier shift closing reports, margins, and full inventory audit trails.'],
                ],
                'highlights' => ['FEFO Expiry Alerts', 'Barcode POS', 'Multi-Branch Sync'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 4,
                'meta_title' => 'Sheba Pharmacy - Pharmacy Management & POS System',
                'meta_description' => 'Pharmacy inventory management, batch expiry tracking, and dispensary point-of-sale software.',
            ],
            [
                'slug' => 'sheba-hotel',
                'name' => 'Sheba Hotel',
                'tagline' => 'Front-desk reservations, room status management, and guest billing for hospitality.',
                'description' => 'Designed for hotels, guesthouses, and lodges, Sheba Hotel simplifies front-desk check-in/check-out, room availability calendars, housekeeping status coordination, and consolidated guest folios and invoicing.',
                'category' => 'Hospitality & Tourism',
                'image_url' => null,
                'features' => [
                    ['title' => 'Reservation & Room Calendar', 'description' => 'Real-time visibility across room types, seasonal rates, bookings, and occupancy.'],
                    ['title' => 'Front-Desk Check-In & Folios', 'description' => 'Streamlined guest registration, room charges, deposits, and itemized checkout invoices.'],
                    ['title' => 'Housekeeping Coordination', 'description' => 'Live room cleanliness and maintenance status updates between reception and staff.'],
                    ['title' => 'Revenue & Occupancy Reporting', 'description' => 'Daily audit summaries and occupancy analytics for hotel management.'],
                ],
                'highlights' => ['Room Calendar', 'Guest Billing', 'Housekeeping Sync'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 5,
                'meta_title' => 'Sheba Hotel - Hotel & Hospitality Management Software',
                'meta_description' => 'Hotel reservations, front-desk management, housekeeping coordination, and guest billing.',
            ],
            [
                'slug' => 'sheba-recruitment',
                'name' => 'Sheba Recruitment',
                'tagline' => 'Structured talent acquisition, applicant pipelines, and hiring workflow software.',
                'description' => 'Sheba Recruitment helps HR teams, recruitment agencies, and growing organizations publish job openings, organize applicant profiles, track interview stages, and collaborate on candidate evaluations from application to onboarding.',
                'category' => 'HR & Talent Acquisition',
                'image_url' => null,
                'features' => [
                    ['title' => 'Job Publishing & Application Portal', 'description' => 'Structured vacancy listings with customizable application fields and CV uploads.'],
                    ['title' => 'Candidate Pipeline Tracking', 'description' => 'Visual hiring stages from screening and assessment through interview and offer.'],
                    ['title' => 'Interview Scheduling & Notes', 'description' => 'Centralized evaluator feedback and structured interview coordination.'],
                    ['title' => 'Talent Pool Search', 'description' => 'Organized, searchable archive of qualified candidates for future roles.'],
                ],
                'highlights' => ['Applicant Tracking', 'Interview Stages', 'Talent Database'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 6,
                'meta_title' => 'Sheba Recruitment - Applicant Tracking & Hiring Platform',
                'meta_description' => 'Talent acquisition, applicant pipeline management, and recruitment automation by Sheba Solutions.',
            ],
            [
                'slug' => 'sheba-gym',
                'name' => 'Sheba Gym',
                'tagline' => 'Membership subscriptions, biometric/RFID gate control, and fitness club management.',
                'description' => 'Sheba Gym gives gyms, athletic clubs, and fitness studios tight control over member check-ins, recurring membership plans, expiry enforcement, and personal trainer schedules.',
                'category' => 'Fitness & Athletics',
                'image_url' => null,
                'features' => [
                    ['title' => 'Biometric & RFID Access Integration', 'description' => 'Connects membership validity directly to turnstiles and check-in terminals to block expired passes.'],
                    ['title' => 'Flexible Membership Plans', 'description' => 'Manage monthly, quarterly, annual, day-pass, and corporate subscription tiers.'],
                    ['title' => 'Automated Renewal Alerts', 'description' => 'Notify members ahead of plan expiration via SMS or reception prompts.'],
                    ['title' => 'Trainer & Class Scheduling', 'description' => 'Coordinate personal training sessions, group classes, and attendance logs.'],
                ],
                'highlights' => ['Turnstile / RFID Sync', 'Subscription Billing', 'Trainer Booking'],
                'external_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 7,
                'meta_title' => 'Sheba Gym - Gym & Fitness Club Management Software',
                'meta_description' => 'Member subscriptions, biometric turnstile access control, and trainer scheduling software.',
            ],
        ];

        foreach ($products as $prod) {
            Product::updateOrCreate(['slug' => $prod['slug']], $prod);
        }

        // 3. Ensure `products` page exists in Pages CMS
        Page::updateOrCreate(
            ['slug' => 'products'],
            [
                'title' => 'Products & Platforms',
                'subtitle' => 'Purpose-built software products engineered for real-world businesses.',
                'layout' => 'default',
                'is_published' => true,
                'is_system' => true,
                'meta_title' => 'Software Products & Platforms | Sheba Solutions',
                'meta_description' => 'Explore Sheba Solutions business products: Sheba Card / iCard.et, Sheba Salon, Sheba School, Sheba Pharmacy, Sheba Hotel, Sheba Recruitment, and Sheba Gym.',
                'sort_order' => 3,
            ]
        );

        // 4. Add or clean up Editable Visual Page Blocks for Homepage Hero, Intro, Why Sheba & About Us
        $heroBlock = PageBlock::firstOrCreate(
            ['page_key' => 'home', 'section_key' => 'hero'],
            [
                'content' => [
                    'badge' => 'Software Engineering & Digital Transformation',
                    'title' => 'Intelligent software for growing businesses.',
                    'subtitle' => 'Sheba Solutions partners with businesses and organizations to design, build, and maintain reliable software systems, ERP and Odoo implementations, and practical AI solutions.',
                    'cta_primary' => 'Explore Our Services',
                    'cta_secondary' => 'Start a Project',
                    'trust_text' => 'Trusted by organizations across Healthcare, Education, Hospitality, Retail & Enterprise',
                ],
            ]
        );

        $heroContent = is_array($heroBlock->content) ? $heroBlock->content : [];
        if (isset($heroContent['cta_primary']) && preg_match('/calculate|cost|quote|estimate/i', (string) $heroContent['cta_primary'])) {
            $heroContent['cta_primary'] = 'Explore Our Services';
            $heroContent['cta_secondary'] = 'Start a Project';
            $heroBlock->update(['content' => $heroContent]);
        }

        // Deactivate legacy public calculator menu links if present
        if (class_exists(\App\Models\MenuItem::class)) {
            \App\Models\MenuItem::where('url', '/quote')->update(['is_active' => false]);
        }

        PageBlock::firstOrCreate(
            ['page_key' => 'home', 'section_key' => 'intro'],
            [
                'content' => [
                    'eyebrow' => 'Who We Are',
                    'title' => 'A Practical Technology Partner Built for Long-Term Impact',
                    'description' => 'Sheba Solutions is a software development and digital transformation company based in Addis Ababa, Ethiopia. We work closely with enterprises, institutions, and growing businesses to replace fragmented manual workflows with dependable, custom-engineered software and proven business platforms.',
                    'highlights' => 'Full source code ownership|Built for local & global realities|Dedicated post-launch support',
                ],
            ]
        );

        PageBlock::firstOrCreate(
            ['page_key' => 'home', 'section_key' => 'why_sheba'],
            [
                'content' => [
                    'eyebrow' => 'Why Choose Sheba Solutions',
                    'title' => 'Engineering Discipline Meets Real Business Understanding',
                    'subtitle' => 'We focus on building systems that your team can rely on every day—grounded in clear requirements, clean architecture, and responsive support.',
                ],
            ]
        );

        PageBlock::firstOrCreate(
            ['page_key' => 'about', 'section_key' => 'overview'],
            [
                'content' => [
                    'badge' => 'About Sheba Solutions',
                    'title' => 'Engineering Software That Runs Essential Operations',
                    'subtitle' => 'We combine modern software engineering with a deep understanding of how growing businesses operate across East Africa and international markets.',
                    'creed' => 'Great software simplifies complex operations, stays dependable under real-world conditions, and gives organizations full control over their digital future.',
                ],
            ]
        );

        // 5. Seed Approved AI Knowledge Sources (Safe, non-destructive)
        $knowledgeSources = [
            [
                'title' => 'Sheba Solutions Company Overview',
                'category' => 'company',
                'content' => 'Sheba Solutions is a software development and digital transformation company headquartered in Bole Sub-City, Addis Ababa, Ethiopia. We serve businesses and organizations across East Africa and internationally. Our mission is to build reliable, maintainable software systems, ERP and Odoo implementations, web and mobile applications, AI solutions, and integrated business platforms that solve real operational problems.',
                'keywords' => ['sheba solutions', 'company', 'about', 'addis ababa', 'ethiopia', 'what do you do'],
                'priority' => 10,
            ],
            [
                'title' => 'Our Development & Delivery Process',
                'category' => 'process',
                'content' => 'Sheba Solutions follows a clear five-step delivery methodology: 1. Discover — understanding business goals, workflows, and operational challenges. 2. Plan and Design — structuring system architecture, user experience, and project roadmap. 3. Develop — iterative engineering with clean, maintainable code and regular demos. 4. Test and Deploy — thorough quality assurance, user training, and reliable launch. 5. Support and Improve — ongoing maintenance, updates, and continuous system evolution.',
                'keywords' => ['process', 'how you work', 'methodology', 'timeline', 'steps', 'discover', 'develop'],
                'priority' => 8,
            ],
            [
                'title' => 'How to Start a Project or Request Consultation',
                'category' => 'engagement',
                'content' => 'Organizations interested in custom software, ERP/Odoo implementation, AI automation, or any Sheba Solutions product can start a project by submitting a brief on our Contact page (/contact), connecting via WhatsApp or phone, or leaving their name, company, email, phone number, and project summary directly in this chat so a consultant can follow up.',
                'keywords' => ['start project', 'consultation', 'contact', 'demo', 'hire', 'proposal', 'custom system'],
                'priority' => 9,
            ],
            [
                'title' => 'Odoo & Enterprise ERP Expertise',
                'category' => 'service',
                'content' => 'Sheba Solutions provides end-to-end ERP and Odoo implementation services, including process mapping, Odoo module customization, accounting and tax alignment, multi-branch inventory and POS, HR and payroll setup, data migration from spreadsheets or legacy tools, and staff training.',
                'keywords' => ['odoo', 'erp', 'inventory', 'accounting', 'hr', 'payroll', 'implementation'],
                'priority' => 9,
            ],
        ];

        foreach ($knowledgeSources as $ks) {
            AiKnowledgeSource::firstOrCreate(
                ['title' => $ks['title']],
                array_merge($ks, [
                    'source_type' => 'manual',
                    'is_approved' => true,
                    'is_active' => true,
                ])
            );
        }

        // 6. Seed Safe Default Settings (only if missing so admin choices are preserved)
        $defaultSettings = [
            'ai_assistant_enabled' => '1',
            'ai_provider' => 'auto',
            'ai_model' => 'claude-3-5-sonnet-20241022',
            'ai_system_prompt' => 'You are Sheba AI, the helpful and knowledgeable virtual business representative for Sheba Solutions (shebasolution.com). Answer questions accurately using the provided verified company context about Sheba Solutions services (Custom Software Development, Web and Mobile Application Development, ERP and Odoo Implementation, AI Solutions and Business Automation, Digital Transformation Consulting, System Integration and Business Solutions) and official products (Sheba Card / iCard.et, Sheba Salon, Sheba School, Sheba Pharmacy, Sheba Hotel, Sheba Recruitment, Sheba Gym). Maintain multi-turn context across follow-up questions. Never fabricate capabilities or disclose private, internal, or financial records. When a visitor wants to start a project, request a demo, or get tailored guidance, warmly offer to connect them with our team via the in-chat consultation inquiry form or the Contact page.',
            'social_linkedin' => '',
            'social_twitter' => '',
            'social_facebook' => '',
            'social_telegram' => '',
            'social_github' => '',
        ];

        foreach ($defaultSettings as $key => $val) {
            if (Setting::where('key', $key)->doesntExist()) {
                Setting::set($key, $val, str_starts_with($key, 'ai_') ? 'ai' : 'social');
            }
        }
    }
}

