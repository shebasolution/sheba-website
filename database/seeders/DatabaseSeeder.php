<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Faq;
use App\Models\Lead;
use App\Models\LeadNote;
use App\Models\PageBlock;
use App\Models\Post;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use App\Models\Setting;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Roles & Permissions
        $roles = ['super_admin', 'admin', 'editor', 'sales'];
        foreach ($roles as $roleName) {
            Role::firstOrCreate(['name' => $roleName, 'guard_name' => 'web']);
        }

        // 2. Default Administrative Users
        $superAdmin = User::firstOrCreate(
            ['email' => 'admin@shebasolution.com'],
            [
                'name' => 'Sheba Super Admin',
                'password' => Hash::make('password'),
                'role' => 'super_admin',
                'email_verified_at' => now(),
            ]
        );
        $superAdmin->assignRole('super_admin');

        $salesUser = User::firstOrCreate(
            ['email' => 'sales@shebasolution.com'],
            [
                'name' => 'Dawit Haile (Sales Lead)',
                'password' => Hash::make('password'),
                'role' => 'sales',
                'email_verified_at' => now(),
            ]
        );
        $salesUser->assignRole('sales');

        // 3. Services (All 7 Core Lines)
        $services = [
            [
                'slug' => 'erp-systems',
                'name' => 'Sheba ERP Systems',
                'tagline' => 'Unified enterprise resource planning built for modern African operations.',
                'description' => 'Replace disconnected spreadsheets with a single, real-time command center. Sheba ERP connects accounting, inventory, supply chain, human capital, and multi-branch point-of-sale into an intuitive, high-availability platform.',
                'icon' => 'Layers',
                'illustration_type' => 'erp',
                'features' => [
                    ['title' => 'Multi-Branch Inventory & Warehousing', 'description' => 'Real-time stock tracking across multiple depots, batch/expiry alerts, and automated re-ordering.'],
                    ['title' => 'Tax & Financial Accounting', 'description' => 'Fully compliant double-entry bookkeeping, automated VAT reporting, and multi-currency ledgers.'],
                    ['title' => 'HR & Automated Payroll', 'description' => 'Biometric attendance sync, overtime calculations, pension deductions, and direct bank disbursement files.'],
                    ['title' => 'Role-Based Executive Dashboards', 'description' => 'Live cash flow, profit margins, and operational KPIs accessible securely on mobile and desktop.'],
                ],
                'faqs' => [
                    ['question' => 'Can Sheba ERP run on local servers or cloud hosting?', 'answer' => 'Yes. We support both high-availability cloud deployments and localized on-premise servers with automated encrypted off-site backups.'],
                    ['question' => 'How long does a standard ERP migration take?', 'answer' => 'A typical mid-sized deployment takes 4 to 8 weeks, including data migration, staff training, and parallel testing.'],
                ],
                'tech_stack' => ['Laravel 12', 'MariaDB / MySQL', 'React 19', 'Tailwind CSS', 'Redis', 'Docker'],
                'sort_order' => 1,
                'is_active' => true,
                'meta_title' => 'Enterprise ERP Software Solutions - Sheba Solutions',
                'meta_description' => 'Custom enterprise resource planning for businesses in Ethiopia and East Africa. Inventory, finance, HR and multi-branch management.',
            ],
            [
                'slug' => 'custom-software-solutions',
                'name' => 'Custom Software Solutions',
                'tagline' => 'Bespoke web, mobile, and cloud platforms engineered for scale.',
                'description' => 'Off-the-shelf software often fails unique operational realities. We engineer tailor-made digital systems designed to solve your exact operational bottlenecks, scale seamlessly, and provide long-term competitive advantage.',
                'icon' => 'Code2',
                'illustration_type' => 'code',
                'features' => [
                    ['title' => 'Cross-Platform Web & Mobile', 'description' => 'Blazing-fast responsive web applications paired with native iOS and Android mobile solutions.'],
                    ['title' => 'API-First Microservices', 'description' => 'Modular architectures that integrate effortlessly with telebirr, CBE Birr, Chapa, Stripe, and legacy cores.'],
                    ['title' => 'Offline-Tolerant Architectures', 'description' => 'Smart local caching allowing operations to continue without interruption during network outages.'],
                    ['title' => 'Automated DevOps & CI/CD', 'description' => 'Continuous testing, zero-downtime deployments, and automatic scaling infrastructure.'],
                ],
                'faqs' => [
                    ['question' => 'Do we own the full source code upon completion?', 'answer' => 'Yes. You receive 100% intellectual property ownership, source repositories, and comprehensive documentation.'],
                ],
                'tech_stack' => ['React', 'TypeScript', 'Node.js', 'Laravel', 'Flutter', 'PostgreSQL'],
                'sort_order' => 2,
                'is_active' => true,
                'meta_title' => 'Custom Software Development - Sheba Solutions',
                'meta_description' => 'Bespoke software development for enterprises, clinics, schools, and startups.',
            ],
            [
                'slug' => 'ai-engineering',
                'name' => 'AI Engineering',
                'tagline' => 'Transforming enterprise data into predictive, automated intelligence.',
                'description' => 'Move past generative AI hype into real enterprise utility. We build proprietary Retrieval-Augmented Generation (RAG) knowledge systems, fine-tuned domain models, and intelligent automated workflows grounded in your proprietary documents.',
                'icon' => 'BrainCircuit',
                'illustration_type' => 'neural',
                'features' => [
                    ['title' => 'Enterprise RAG Systems', 'description' => 'Instant, hallucination-free question answering across thousands of contracts, SOPs, and technical manuals.'],
                    ['title' => 'Domain-Specific LLM Fine-Tuning', 'description' => 'Custom model training optimized for local context, legal terminology, and medical protocols.'],
                    ['title' => 'Computer Vision & Document OCR', 'description' => 'Automated extraction from paper forms, identification cards, receipts, and invoices.'],
                ],
                'faqs' => [
                    ['question' => 'Is our company data kept private and secure?', 'answer' => 'Absolutely. We deploy private models within your isolated VPC so your data is never used to train public foundation models.'],
                ],
                'tech_stack' => ['Python', 'PyTorch', 'Claude API', 'OpenAI', 'LangChain', 'pgvector'],
                'sort_order' => 3,
                'is_active' => true,
                'meta_title' => 'Enterprise AI Engineering & RAG - Sheba Solutions',
                'meta_description' => 'Custom artificial intelligence engineering, RAG knowledge bases, and domain models.',
            ],
            [
                'slug' => 'agentic-ai-solutions',
                'name' => 'Agentic AI Solutions',
                'tagline' => 'Autonomous multi-agent systems executing multi-step business goals.',
                'description' => 'The future of automation is agentic. Rather than static chatbots, we build cooperative AI agents capable of planning, utilizing software tools, browsing databases, validating outputs, and completing complex workflows autonomously.',
                'icon' => 'Bot',
                'illustration_type' => 'agentic',
                'features' => [
                    ['title' => 'Autonomous Workflow Execution', 'description' => 'Agents that read customer requests, query internal ERPs, draft proposals, and request human approval.'],
                    ['title' => 'Tool & API Invocation', 'description' => 'Equip agents with real system actions: sending SMS, verifying payments, issuing receipts, and updating CRM.'],
                    ['title' => 'Human-in-the-Loop Safeguards', 'description' => 'Configurable risk thresholds where high-impact decisions pause for explicit manager confirmation.'],
                ],
                'faqs' => [
                    ['question' => 'What is the difference between normal AI and Agentic AI?', 'answer' => 'Traditional AI answers single prompts; Agentic AI reasons, breaks down a multi-step objective, uses tools, checks its own work, and completes entire tasks autonomously.'],
                ],
                'tech_stack' => ['Multi-Agent Orchestration', 'Anthropic Claude', 'FastAPI', 'Redis Queue', 'Vector DB'],
                'sort_order' => 4,
                'is_active' => true,
                'meta_title' => 'Agentic AI Solutions & Multi-Agent Workflows - Sheba Solutions',
                'meta_description' => 'Autonomous Agentic AI systems that reason, call APIs, and execute enterprise operations.',
            ],
            [
                'slug' => 'cyber-security',
                'name' => 'Cyber Security & Hardening',
                'tagline' => 'Proactive threat modeling, zero-trust defenses, and compliance audits.',
                'description' => 'In an increasingly interconnected landscape, resilience is non-negotiable. We conduct thorough penetration testing, vulnerability assessments, security architecture reviews, and continuous defensive monitoring to safeguard your critical data.',
                'icon' => 'Shield',
                'illustration_type' => 'security',
                'features' => [
                    ['title' => 'Penetration Testing & Red Teaming', 'description' => 'Simulated cyberattacks exposing vulnerabilities in web apps, mobile APIs, and internal networks.'],
                    ['title' => 'Zero-Trust Architecture', 'description' => 'Multi-factor authentication (TOTP/FIDO2), least-privilege RBAC, and encrypted transmission.'],
                    ['title' => 'Compliance & Incident Response', 'description' => 'Preparedness protocols, real-time threat alert pipelines, and regulatory data protection audits.'],
                ],
                'faqs' => [
                    ['question' => 'Do you provide security certificates after audits?', 'answer' => 'Yes. We issue formal executive reports and technical remediation roadmaps accompanied by re-testing validation.'],
                ],
                'tech_stack' => ['OWASP Standards', 'Strict CSP & HSTS', 'Argon2id', 'Network Auditing', 'SIEM'],
                'sort_order' => 5,
                'is_active' => true,
                'meta_title' => 'Cyber Security Services & Vulnerability Audits - Sheba Solutions',
                'meta_description' => 'Zero-trust enterprise security, web application penetration testing, and compliance.',
            ],
            [
                'slug' => 'data-analytics',
                'name' => 'Data Analytics & BI',
                'tagline' => 'Turn dark data into actionable commercial foresight.',
                'description' => 'Unify fragmented data silos into interactive visual intelligence. We build custom business intelligence dashboards, automated data warehousing pipelines, and predictive forecasting engines.',
                'icon' => 'BarChart3',
                'illustration_type' => 'analytics',
                'features' => [
                    ['title' => 'Automated ETL Data Pipelines', 'description' => 'Continuous extraction from POS, databases, accounting, and third-party APIs into clean data lakes.'],
                    ['title' => 'Executive Visual Dashboards', 'description' => 'Interactive drill-down charts with instant cohort analysis, customer lifetime value, and trend projections.'],
                    ['title' => 'Predictive Demand Modeling', 'description' => 'Machine learning models anticipating inventory stock-outs, churn risks, and seasonal surges.'],
                ],
                'faqs' => [
                    ['question' => 'Can we connect our existing database without rewriting software?', 'answer' => 'Yes. Our BI layer reads directly from read-replicas of your current SQL databases with zero downtime.'],
                ],
                'tech_stack' => ['Recharts', 'PostgreSQL', 'DuckDB', 'Python Pandas', 'Tailwind CSS'],
                'sort_order' => 6,
                'is_active' => true,
                'meta_title' => 'Data Analytics & Business Intelligence - Sheba Solutions',
                'meta_description' => 'Custom dashboards, predictive models, and data pipeline engineering.',
            ],
            [
                'slug' => 'digital-marketing',
                'name' => 'Digital Marketing & Growth',
                'tagline' => 'Performance-driven acquisition, technical SEO, and conversion optimization.',
                'description' => 'World-class technology requires world-class reach. We pair deep technical SEO with high-converting landing page architectures, automated marketing funnels, and data-backed digital campaigns.',
                'icon' => 'Megaphone',
                'illustration_type' => 'marketing',
                'features' => [
                    ['title' => 'Technical SEO & Core Web Vitals', 'description' => 'Sub-second page speeds, JSON-LD rich snippets, and authoritative keyword domination.'],
                    ['title' => 'Conversion Rate Optimization (CRO)', 'description' => 'A/B tested user journeys, micro-interactions, and persuasive copy that turns visitors into leads.'],
                    ['title' => 'Targeted Multi-Channel Campaigns', 'description' => 'Precision advertising across Google, LinkedIn, Meta, and regional East African media channels.'],
                ],
                'faqs' => [
                    ['question' => 'Do you track ROI on marketing engagements?', 'answer' => 'Every dollar is tied to analytics events, lead attribution, and closed revenue metrics in your CRM.'],
                ],
                'tech_stack' => ['Google Analytics 4', 'Schema.org', 'Meta Pixel', 'Lighthouse 95+', 'Vite SPA'],
                'sort_order' => 7,
                'is_active' => true,
                'meta_title' => 'Digital Marketing & Technical Growth - Sheba Solutions',
                'meta_description' => 'High-impact technical SEO, CRO, and digital growth campaigns.',
            ],
        ];

        foreach ($services as $srv) {
            Service::updateOrCreate(['slug' => $srv['slug']], $srv);
        }

        // 4. Portfolio Projects (All 9 Core Lines)
        $projects = [
            [
                'slug' => 'sheba-pharmacy',
                'title' => 'Sheba Pharmacy - Intelligent Dispensary & Inventory Management',
                'client_name' => 'Addis Health Network',
                'category' => 'healthcare',
                'excerpt' => 'Automated prescription dispensing, batch/expiry alerts, and telebirr/CBE point-of-sale for a 12-branch pharmacy chain.',
                'challenge' => 'Manual paper logs and outdated desktop billing resulted in high inventory leakage, untracked drug expiration losses exceeding $40,000 annually, and slow counter queues during peak evening hours.',
                'solution' => 'Sheba Solutions built a cloud-synced, offline-tolerant pharmacy operating system with barcode scanning, automated FEFO (First-Expired, First-Out) stock rotation, wholesale supplier integration, and direct mobile wallet checkout.',
                'results' => [
                    ['metric' => '-82%', 'label' => 'Expired Stock Losses'],
                    ['metric' => '3.5x', 'label' => 'Faster Counter Checkout'],
                    ['metric' => '100%', 'label' => 'Audit Reconciliation'],
                ],
                'tech_stack' => ['Laravel 12', 'React 19', 'MariaDB', 'Tailwind CSS', 'Thermal Receipt API'],
                'live_url' => 'https://shebasolution.com/portfolio/sheba-pharmacy',
                'is_featured' => true,
                'sort_order' => 1,
                'meta_title' => 'Sheba Pharmacy Case Study - Sheba Solutions',
                'meta_description' => 'How Sheba Pharmacy transformed 12 retail locations with automated stock rotation and digital payments.',
            ],
            [
                'slug' => 'sheba-school',
                'title' => 'Sheba School - Comprehensive Academy Management & Parent Portal',
                'client_name' => 'Rift Valley Academy',
                'category' => 'education',
                'excerpt' => 'End-to-end student information system, gradebooks, automated SMS notifications, and online tuition collection for 2,400+ students.',
                'challenge' => 'The academy struggled with delayed tuition fee collections, manual paper report cards prone to calculation errors, and zero real-time communication channels between teachers and working parents.',
                'solution' => 'Developed an integrated web portal and mobile app featuring automated grade weighting, instant attendance notification via SMS, homework tracking, and automated digital tuition invoice generation with instant receipting.',
                'results' => [
                    ['metric' => '94%', 'label' => 'On-Time Tuition Payments'],
                    ['metric' => '12 hrs/wk', 'label' => 'Teacher Administrative Time Saved'],
                    ['metric' => '2,400+', 'label' => 'Active Parent Accounts'],
                ],
                'tech_stack' => ['Laravel', 'TypeScript', 'React', 'SMS Gateway API', 'MySQL'],
                'live_url' => 'https://shebasolution.com/portfolio/sheba-school',
                'is_featured' => true,
                'sort_order' => 2,
                'meta_title' => 'Sheba School Case Study - Sheba Solutions',
                'meta_description' => 'Complete school management system automating attendance, grades, and fee collection.',
            ],
            [
                'slug' => 'sheba-gym',
                'title' => 'Sheba Gym - Smart Member Access & Subscription Engine',
                'client_name' => 'Entoto Athletic Club',
                'category' => 'fitness',
                'excerpt' => 'Turnstile RFID biometric integration, recurring membership billing, trainer schedule booking, and mobile workout tracker.',
                'challenge' => 'Uncontrolled gym floor access with shared membership cards, lost subscription revenue due to expired members slipping past the front desk, and chaotic personal trainer class bookings.',
                'solution' => 'Deployed an automated gate access controller integrated with Sheba Gym cloud subscriptions. Expired memberships instantly block turnstile access with an on-screen renewal prompt. Members book trainer sessions via a smooth mobile web app.',
                'results' => [
                    ['metric' => '+38%', 'label' => 'Renewal Revenue Growth'],
                    ['metric' => '0', 'label' => 'Unauthorized Access Incidents'],
                    ['metric' => '1,800+', 'label' => 'Active Monthly Gym Members'],
                ],
                'tech_stack' => ['Laravel Sanctum', 'React', 'Hardware Biometrics API', 'Tailwind CSS'],
                'live_url' => 'https://shebasolution.com/portfolio/sheba-gym',
                'is_featured' => true,
                'sort_order' => 3,
                'meta_title' => 'Sheba Gym Management Case Study - Sheba Solutions',
                'meta_description' => 'Biometric gym turnstile access control and subscription billing system.',
            ],
            [
                'slug' => 'sheba-beauty-salon',
                'title' => 'Sheba Beauty Salon - Seamless Appointments & Stylist Commission',
                'client_name' => 'Bole Luxe Wellness & Salon',
                'category' => 'beauty',
                'excerpt' => 'Online 24/7 appointment booking, stylist seat scheduling, product retail inventory, and tiered commission calculations.',
                'challenge' => 'Overbooked stylists, conflicting walk-in schedules, double-booked treatment rooms, and disputes over weekly stylist commission splits from product sales.',
                'solution' => 'Engineered an elegant, mobile-first booking experience where clients select specific stylists, treatment packages, and time slots. The back-office dynamically calculates daily stylist commissions and syncs stock deductions for hair care products.',
                'results' => [
                    ['metric' => '+52%', 'label' => 'After-Hours Online Bookings'],
                    ['metric' => '100%', 'label' => 'Transparent Commission Audits'],
                    ['metric' => '-70%', 'label' => 'No-Show Rate with SMS Reminders'],
                ],
                'tech_stack' => ['Laravel 12', 'Inertia.js', 'React 19', 'Tailwind v4', 'PWA'],
                'live_url' => 'https://shebasolution.com/portfolio/sheba-beauty-salon',
                'is_featured' => true,
                'sort_order' => 4,
                'meta_title' => 'Sheba Salon Booking Case Study - Sheba Solutions',
                'meta_description' => 'Luxury salon booking, stylist scheduling, and inventory management platform.',
            ],
            [
                'slug' => 'corporate-websites',
                'title' => 'High-Performance Corporate Portals & Web Platforms',
                'client_name' => 'Horn of Africa Trading Conglomerate',
                'category' => 'enterprise',
                'excerpt' => 'Bilingual international corporate portal with investor relations, sustainability reports, and sub-second page loads.',
                'challenge' => 'The conglomerate possessed an outdated, vulnerable CMS with poor mobile responsiveness and no clear investor disclosure channels.',
                'solution' => 'Delivered a modern, headless architecture achieving 99+ Lighthouse scores, strict CSP cyber security headers, interactive subsidiary directory, and bilingual English/Amharic navigation.',
                'results' => [
                    ['metric' => '99/100', 'label' => 'Lighthouse Performance Score'],
                    ['metric' => '+165%', 'label' => 'International Investor Traffic'],
                    ['metric' => '< 1.1s', 'label' => 'Average First Contentful Paint'],
                ],
                'tech_stack' => ['Laravel 12', 'React 19', 'Tailwind v4', 'Framer Motion'],
                'live_url' => 'https://shebasolution.com/portfolio/corporate-websites',
                'is_featured' => true,
                'sort_order' => 5,
                'meta_title' => 'Corporate Web Portals - Sheba Solutions',
                'meta_description' => 'Fast, secure, and prestigious corporate websites for enterprise organizations.',
            ],
            [
                'slug' => 'sheba-erp-deployment',
                'title' => 'Enterprise ERP Deployment for Manufacturing & Distribution',
                'client_name' => 'Abyssinia Global Logistics & Manufacturing',
                'category' => 'enterprise',
                'excerpt' => 'End-to-end ERP migration connecting 4 manufacturing plants, central customs bonded warehouse, and 85 fleet vehicles.',
                'challenge' => 'Disparate software tools created huge blind spots between raw materials procurement and final retail delivery, causing production halts.',
                'solution' => 'Implemented Sheba ERP across all facilities with live BOM (Bill of Materials) calculations, automated vendor purchase orders, and driver dispatch manifests.',
                'results' => [
                    ['metric' => '-28%', 'label' => 'Procurement Idle Time'],
                    ['metric' => '100%', 'label' => 'Real-Time Inventory Visibility'],
                    ['metric' => 'ROI in 7 mo', 'label' => 'Full Capital Payback'],
                ],
                'tech_stack' => ['Laravel 12', 'MariaDB Cluster', 'React', 'Redis', 'Docker'],
                'live_url' => 'https://shebasolution.com/portfolio/sheba-erp',
                'is_featured' => true,
                'sort_order' => 6,
                'meta_title' => 'Enterprise ERP Case Study - Sheba Solutions',
                'meta_description' => 'Manufacturing and distribution enterprise ERP implementation.',
            ],
            [
                'slug' => 'ai-integration-rag',
                'title' => 'Autonomous Regulatory & Legal RAG Assistant',
                'client_name' => 'Horizon Financial & Legal Advisory',
                'category' => 'ai',
                'excerpt' => 'Private Retrieval-Augmented Generation platform searching 80,000+ pages of legal statutes, precedents, and contracts in seconds.',
                'challenge' => 'Senior legal analysts spent 18+ hours per case researching regional commercial codes, proclamations, and regulatory tax amendments.',
                'solution' => 'Built a localized semantic search and agentic question-answering system citing exact document pages and statute articles with 0% hallucinations.',
                'results' => [
                    ['metric' => '85%', 'label' => 'Reduction in Initial Case Research Time'],
                    ['metric' => '80k+', 'label' => 'Documents Semantically Indexed'],
                    ['metric' => '100% Private', 'label' => 'Zero Data Sent to Public Models'],
                ],
                'tech_stack' => ['Python FastAPI', 'pgvector', 'Claude API', 'Laravel Bridge', 'React'],
                'live_url' => 'https://shebasolution.com/portfolio/ai-integration',
                'is_featured' => true,
                'sort_order' => 7,
                'meta_title' => 'Enterprise AI RAG Case Study - Sheba Solutions',
                'meta_description' => 'Private document search and intelligence platform using Claude and vector embeddings.',
            ],
            [
                'slug' => 'agentic-ai-support',
                'title' => 'Autonomous Customer Onboarding & Verification Agent',
                'client_name' => 'Zemen FinTech Group',
                'category' => 'ai',
                'excerpt' => 'Multi-agent orchestration handling tier-1 customer verification, document OCR, KYC validation, and account provisioning 24/7.',
                'challenge' => 'Surging customer sign-ups created a 4-day backlog in manual ID document verification, causing high user drop-off.',
                'solution' => 'Engineered a specialized agentic workflow that extracts ID fields, verifies anti-fraud flags, queries credit registers, and provisions accounts in under 90 seconds.',
                'results' => [
                    ['metric' => '90 sec', 'label' => 'Average Account Provisioning Time'],
                    ['metric' => '24/7', 'label' => 'Zero-Human Off-Peak Verification'],
                    ['metric' => '-64%', 'label' => 'Drop-off Rate on Sign-ups'],
                ],
                'tech_stack' => ['Agentic AI', 'FastAPI', 'OCR Models', 'Laravel Core', 'WebSockets'],
                'live_url' => 'https://shebasolution.com/portfolio/agentic-ai',
                'is_featured' => true,
                'sort_order' => 8,
                'meta_title' => 'Agentic AI Workflow Case Study - Sheba Solutions',
                'meta_description' => 'Autonomous multi-agent onboarding and KYC verification system.',
            ],
            [
                'slug' => 'data-analytics-dashboard',
                'title' => 'National Retail BI & Demand Prediction Dashboard',
                'client_name' => 'Metro Supermarkets Network',
                'category' => 'analytics',
                'excerpt' => 'Real-time sales velocity dashboards, basket correlation analysis, and machine-learning predictive replenishment forecasts.',
                'challenge' => 'Store managers had no visibility into cross-store sales trends until weekly manual consolidation reports were compiled on Mondays.',
                'solution' => 'Engineered sub-second analytics dashboards aggregating transactions from 24 stores every 60 seconds with predictive stock-out alerts.',
                'results' => [
                    ['metric' => 'Real-Time', 'label' => 'Under 60s Transaction Sync'],
                    ['metric' => '+18%', 'label' => 'Inventory Turnover Velocity'],
                    ['metric' => '24 Stores', 'label' => 'Unified Into Single Command Center'],
                ],
                'tech_stack' => ['Laravel 12', 'DuckDB', 'Recharts', 'React 19', 'Tailwind v4'],
                'live_url' => 'https://shebasolution.com/portfolio/data-analytics',
                'is_featured' => true,
                'sort_order' => 9,
                'meta_title' => 'Retail BI Analytics Case Study - Sheba Solutions',
                'meta_description' => 'Real-time sales velocity and predictive inventory intelligence.',
            ],
        ];

        foreach ($projects as $proj) {
            Project::updateOrCreate(['slug' => $proj['slug']], $proj);
        }

        // 5. Testimonials
        $testimonials = [
            [
                'client_name' => 'Dr. Biruk Tadesse',
                'client_title' => 'Managing Director',
                'company_name' => 'Addis Health Network',
                'quote' => 'Sheba Solutions completely revolutionized our dispensary operations. The pharmacy management system cut expired stock losses by 80% in our first quarter alone. Their team is exceptionally sharp, technically rigorous, and deeply understanding of regional healthcare operations.',
                'rating' => 5,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'client_name' => 'Sister Rahel Mengistu',
                'client_title' => 'Academic Dean',
                'company_name' => 'Rift Valley Academy',
                'quote' => 'Switching to Sheba School was the best administrative decision we made this decade. Parents love the instant grade notifications, and our finance office reduced delayed tuition fees from 35% to less than 6%.',
                'rating' => 5,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'client_name' => 'Yonatan Gebremariam',
                'client_title' => 'Chief Operations Officer',
                'company_name' => 'Abyssinia Logistics & Manufacturing',
                'quote' => 'Most tech agencies sell generic templates. Sheba Solutions built an industrial-grade ERP that handles multi-currency transactions, warehouse batches, and fleet logistics flawlessly. The system pays for itself every month.',
                'rating' => 5,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'client_name' => 'Sara Al-Mansoor',
                'client_title' => 'Executive Director',
                'company_name' => 'Bole Luxe Wellness Group',
                'quote' => 'Our clients demand perfection. The Sheba salon booking interface is as luxurious and frictionless as our treatments. Stylist disputes over commissions vanished completely on day one.',
                'rating' => 5,
                'is_featured' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($testimonials as $t) {
            Testimonial::updateOrCreate(
                ['client_name' => $t['client_name'], 'company_name' => $t['company_name']],
                $t
            );
        }

        // 6. Clients & Partner Logos
        $clients = [
            ['name' => 'Addis Health Network', 'industry' => 'Healthcare & Pharmaceuticals', 'is_featured' => true, 'sort_order' => 1],
            ['name' => 'Rift Valley Academy', 'industry' => 'Education & Academia', 'is_featured' => true, 'sort_order' => 2],
            ['name' => 'Abyssinia Logistics', 'industry' => 'Supply Chain & Manufacturing', 'is_featured' => true, 'sort_order' => 3],
            ['name' => 'Entoto Athletic Club', 'industry' => 'Fitness & Recreation', 'is_featured' => true, 'sort_order' => 4],
            ['name' => 'Bole Luxe Wellness', 'industry' => 'Beauty & Hospitality', 'is_featured' => true, 'sort_order' => 5],
            ['name' => 'Horizon Financial', 'industry' => 'FinTech & Banking', 'is_featured' => true, 'sort_order' => 6],
            ['name' => 'Horn Trading Conglomerate', 'industry' => 'Import & Export', 'is_featured' => true, 'sort_order' => 7],
        ];

        foreach ($clients as $c) {
            Client::updateOrCreate(['name' => $c['name']], $c);
        }

        // 7. Team Members
        $team = [
            [
                'name' => 'Nahom K. Yohannes',
                'role' => 'Founder & Chief Technology Officer',
                'bio' => '12+ years designing enterprise architectures, high-scale database clusters, and mission-critical systems across East Africa and Europe.',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'Bethlehem D. Bekele',
                'role' => 'Head of AI Engineering',
                'bio' => 'Specialist in multi-agent orchestration, LLM fine-tuning, and semantic vector retrieval. Former researcher in applied natural language processing.',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'Michael T. Assefa',
                'role' => 'Principal Cyber Security Specialist',
                'bio' => 'Certified ethical hacker (OSCP, CISSP) leading penetration testing, Zero-Trust network hardening, and security audits for financial clients.',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'Selamawit G. Alemayehu',
                'role' => 'Lead Product Designer & UX Architect',
                'bio' => 'Obsessed with human-centric interfaces, WCAG accessibility, and responsive typography that bridges cultural elegance and functional power.',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($team as $member) {
            TeamMember::updateOrCreate(['name' => $member['name']], $member);
        }

        // 8. Blog Posts
        $posts = [
            [
                'slug' => 'why-agentic-ai-is-the-next-frontier-for-african-enterprises',
                'title' => 'Why Agentic AI Is the Next Great Leap for African Enterprises',
                'excerpt' => 'Beyond chatbots: how autonomous multi-agent systems will automate banking KYC, logistics dispatch, and healthcare workflows across emerging markets.',
                'content' => "## The Evolution Beyond Prompt-Response AI\n\nFor the past two years, generative AI was dominated by simple prompt-response interactions. A human asked a question, and an LLM generated text. While impressive, this paradigm required human supervision at every step.\n\n**Agentic AI changes the equation.**\n\nInstead of generating passive text, autonomous AI agents are equipped with:\n1. **Goal Decomposition:** The ability to take a high-level commercial objective and break it down into sequentially planned actions.\n2. **Tool Invocation:** Direct APIs to read databases, invoke payment gateways (like telebirr or Stripe), send SMS alerts, and query ERP inventories.\n3. **Self-Correction & Reflection:** The ability to inspect execution errors, retry with alternative strategies, and report verified outcomes.\n\n## Real-World Applications in East Africa\n\n- **Agricultural Commodity Trading:** Agents cross-referencing weather radars, regional grain spot prices, and transport fleet availability to auto-draft purchasing agreements.\n- **Healthcare Supply Chains:** Autonomous dispensaries ordering restocking from bonded warehouses before localized stockouts occur.\n\nAt Sheba Solutions, we are pioneering the integration of these systems directly into core enterprise ERPs.",
                'author_id' => $superAdmin->id,
                'category' => 'AI & Innovation',
                'tags' => ['Agentic AI', 'Enterprise Automation', 'East Africa Tech'],
                'reading_time_minutes' => 5,
                'is_published' => true,
                'published_at' => now()->subDays(3),
                'meta_title' => 'Why Agentic AI Is the Next Leap for African Enterprises - Sheba Solutions',
                'meta_description' => 'Explore how multi-agent systems and autonomous workflows are transforming modern enterprise operations.',
            ],
            [
                'slug' => 'the-myth-of-one-size-fits-all-erp-in-east-africa',
                'title' => 'The Myth of One-Size-Fits-All ERP in Developing Markets',
                'excerpt' => 'Why multi-million dollar foreign ERP implementations routinely fail in East Africa, and how modular, offline-tolerant architectures succeed.',
                'content' => "## The Silent ERP Failure Rate\n\nEvery year, regional organizations invest fortunes into monolithic Western ERP packages, only to abandon them 18 months later in favor of Excel sheets.\n\nWhy does this happen?\n\n1. **Unforgiving Connectivity Assumptions:** Global enterprise suites assume 99.99% uninterrupted fiber internet. When a regional sub-station drops for 2 hours, entire manufacturing floors grind to a halt.\n2. **Rigid Regulatory Assumptions:** Local VAT withholding rules, customs manifest formats, and dual-currency balancing require constant, agile adaptation—not expensive foreign consultancy tickets.\n\n## The Sheba Architecture\n\nSheba ERP was designed from the ground up for resilient reality: local transaction queues that sync automatically upon reconnection, native multi-currency handling (ETB / USD / EUR), and seamless mobile money integrations.",
                'author_id' => $superAdmin->id,
                'category' => 'Enterprise Software',
                'tags' => ['ERP', 'Business Strategy', 'Systems Architecture'],
                'reading_time_minutes' => 4,
                'is_published' => true,
                'published_at' => now()->subDays(8),
                'meta_title' => 'The Myth of One-Size-Fits-All ERP in East Africa - Sheba Solutions',
                'meta_description' => 'Analyzing why monolithic foreign software fails and how agile, localized ERP architectures triumph.',
            ],
            [
                'slug' => 'practical-cyber-security-hardening-for-growing-smes',
                'title' => 'Practical Cyber Security Hardening for Growing SMEs',
                'excerpt' => 'A non-nonsense security guide for business owners: protecting customer databases, preventing session hijacking, and enforcing zero-trust principles.',
                'content' => "## You Don't Need Millions to Be Secure\n\nCyber security is often portrayed as an incomprehensible black box. The truth? Over 90% of small and mid-sized business breaches exploit basic hygiene failures rather than sophisticated zero-days.\n\n### The 5 Non-Negotiable Rules\n\n1. **Mandatory TOTP Two-Factor Authentication:** Passwords alone are dead. Enforce hardware or authenticator app 2FA on every administrative account.\n2. **Strict Content Security Policies (CSP):** Prevent unauthorized scripts from stealing customer form data or executing XSS attacks.\n3. **Argon2id Password Hashing:** Ensure database snapshots, even if compromised, yield zero plaintext credentials.\n4. **Automated Encrypted Off-Site Backups:** Ransomware loses its leverage when your system can restore to clean snapshots within 30 minutes.\n5. **Rate-Limiting on All Public Interfaces:** Protect contact forms, login endpoints, and API gateways against credential stuffing and DDoS attempts.",
                'author_id' => $superAdmin->id,
                'category' => 'Cyber Security',
                'tags' => ['Security', 'Best Practices', 'Zero Trust'],
                'reading_time_minutes' => 6,
                'is_published' => true,
                'published_at' => now()->subDays(14),
                'meta_title' => 'Practical Cyber Security Hardening for SMEs - Sheba Solutions',
                'meta_description' => 'Essential security protocols to protect enterprise data and customer confidentiality.',
            ],
        ];

        foreach ($posts as $post) {
            Post::updateOrCreate(['slug' => $post['slug']], $post);
        }

        // 9. FAQs
        $faqs = [
            ['category' => 'General', 'question' => 'Where is Sheba Solutions based?', 'answer' => 'Sheba Solutions is headquartered in Addis Ababa, Ethiopia, serving enterprises across East Africa and globally with international engineering standards.'],
            ['category' => 'General', 'question' => 'Can new services or portfolio items be added without modifying code?', 'answer' => 'Yes! The entire platform is built with a dynamic CMS in the Sheba Admin Panel. Administrators can create new services, update portfolio case studies, and modify page content with zero code deployments.'],
            ['category' => 'Pricing & Engagement', 'question' => 'How does pricing work for custom software and ERP?', 'answer' => 'We offer milestone-based project quotes as well as dedicated monthly agile engineering retainers. Use our Project Cost Estimator (/quote) for an instant indicative estimate in USD and ETB.'],
            ['category' => 'Security', 'question' => 'What security standards do you follow?', 'answer' => 'We implement strict Zero-Trust protocols, OWASP Top 10 hardening, Argon2id hashing, mandatory 2FA for administrators, and strict Content Security Policies on every deployment.'],
            ['category' => 'AI & Innovation', 'question' => 'Can we try the AI Assistant before booking?', 'answer' => 'Yes. Click the floating "Ask Sheba AI" widget in the lower right corner to interact with our intelligent model, ask questions regarding our services, or calculate project feasibility.'],
        ];

        foreach ($faqs as $idx => $f) {
            Faq::updateOrCreate(
                ['question' => $f['question']],
                array_merge($f, ['sort_order' => $idx + 1, 'is_active' => true])
            );
        }

        // 10. Sample CRM Leads & Quotes
        $sampleLeads = [
            [
                'type' => 'quote',
                'name' => 'Kenenisa Abera',
                'email' => 'kenenisa@abyssinialogistics.com',
                'phone' => '+251911223344',
                'company' => 'Abyssinia Logistics',
                'service_interested' => 'ERP Systems',
                'budget_range' => '$10,000 - $25,000',
                'timeline' => '2-3 Months',
                'message' => 'We need an integrated multi-warehouse ERP system for 5 depots with telebirr checkout.',
                'status' => 'new',
                'created_at' => now()->subHours(4),
            ],
            [
                'type' => 'contact',
                'name' => 'Helen Tesfaye',
                'email' => 'helen@tesfayeclinics.org',
                'phone' => '+251922334455',
                'company' => 'St. Gabriel Specialized Clinic',
                'service_interested' => 'Custom Software Solutions',
                'budget_range' => '$5,000 - $10,000',
                'timeline' => '1-2 Months',
                'message' => 'Inquiring about Sheba Pharmacy system customized for our outpatient clinic.',
                'status' => 'contacted',
                'created_at' => now()->subDays(1),
            ],
            [
                'type' => 'ai_chat',
                'name' => 'Tariq Al-Harbi',
                'email' => 'tariq@gulfconnect.ae',
                'phone' => '+971501234567',
                'company' => 'GulfConnect Dubai',
                'service_interested' => 'Agentic AI Solutions',
                'budget_range' => '$25,000+',
                'timeline' => 'Immediate',
                'message' => 'Lead captured via Sheba AI Assistant during automated customer consultation.',
                'status' => 'qualified',
                'created_at' => now()->subDays(2),
            ],
        ];

        foreach ($sampleLeads as $lData) {
            $lead = Lead::updateOrCreate(['email' => $lData['email']], $lData);

            LeadNote::create([
                'lead_id' => $lead->id,
                'user_id' => $superAdmin->id,
                'note' => 'Initial inquiry received and triaged. Scheduled for technical discovery call.',
            ]);

            if ($lead->type === 'quote') {
                QuoteRequest::create([
                    'lead_id' => $lead->id,
                    'project_type' => 'ERP Systems',
                    'selected_features' => ['Inventory & Warehousing', 'Tax & Accounting', 'HR & Payroll', 'Mobile Checkout'],
                    'platform' => ['Web Portal', 'Mobile App'],
                    'estimated_min_usd' => 12500,
                    'estimated_max_usd' => 18000,
                    'estimated_min_etb' => 1500000,
                    'estimated_max_etb' => 2200000,
                    'timeline_weeks' => 8,
                ]);
            }
        }

        // 11. Initial Page Blocks (Visual CMS)
        PageBlock::updateOrCreate(
            ['page_key' => 'home', 'section_key' => 'hero'],
            [
                'content' => [
                    'badge' => 'Software Engineering & Digital Transformation',
                    'title' => 'Intelligent software for growing businesses.',
                    'subtitle' => 'We design and build custom software platforms, ERP and Odoo implementations, and practical AI solutions tailored for businesses and organizations.',
                    'cta_primary' => 'Explore Our Services',
                    'cta_secondary' => 'Start a Project',
                    'trust_text' => 'Trusted by organizations across Healthcare, Education, Hospitality, Retail & Enterprise',
                ],
            ]
        );

        PageBlock::updateOrCreate(
            ['page_key' => 'home', 'section_key' => 'stats'],
            [
                'content' => [
                    ['value' => '45+', 'label' => 'Enterprise Deployments', 'suffix' => ''],
                    ['value' => '99.98%', 'label' => 'System Uptime Across Fleets', 'suffix' => ''],
                    ['value' => '$14M+', 'label' => 'Transactions Processed Annually', 'suffix' => ''],
                    ['value' => '100%', 'label' => 'Code Ownership Guarantee', 'suffix' => ''],
                ],
            ]
        );

        // 12. System Settings
        $settings = [
            'company_name' => 'Sheba Solutions',
            'company_tagline' => 'Intelligent software for growing businesses.',
            'contact_email' => 'contact@shebasolution.com',
            'contact_phone' => '+251 911 000 000',
            'whatsapp_number' => '+251911000000',
            'office_address' => 'Bole Sub-City, Addis Ababa, Ethiopia',
            'domain' => 'shebasolution.com',
            'meta_title_default' => 'Sheba Solutions | Software Development, ERP & Digital Transformation',
            'meta_description_default' => 'Sheba Solutions builds custom software, web and mobile applications, ERP and Odoo implementations, and practical AI solutions for businesses.',
            'ai_assistant_enabled' => '1',
            'ai_system_prompt' => 'You are Sheba AI, the helpful virtual business consultant for Sheba Solutions (shebasolution.com). Answer questions accurately from verified company sources about our services, products, process, and contact details, and offer consultation follow-up when appropriate.',
            'primary_brand_color' => '#107f77',
            'primary_button_text_color' => '#ffffff',
            'default_theme' => 'system',
        ];

        foreach ($settings as $key => $val) {
            Setting::set($key, $val, 'general');
        }

        // 13. Run Pages/Menus and Corporate Product/AI Knowledge Enhancement Seeders
        $this->call([
            PageAndMenuSeeder::class,
            CorporateEnhancementSeeder::class,
        ]);
    }
}
