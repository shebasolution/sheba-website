# Sheba Solutions - System Architecture & Plan

> **Master Specification**: `sheba-solutions-claude-code-prompt.md`  
> **Status**: Production Architecture Document  
> **Domain**: shebasolution.com (cPanel Shared/VPS, PHP 8.2+/8.3 + MySQL)

---

## 1. Overall System Architecture

```
                  +---------------------------------------------+
                  |                 Client Browsers             |
                  |     (Mobile 360px+ / Tablet / Desktop)      |
                  +----------------------+----------------------+
                                         |
                   HTTPS (HSTS, Strict CSP, Cloudflare Turnstile)
                                         |
                                         v
+---------------------------------------------------------------------------------+
|                       cPanel Web Server Environment                             |
|                                                                                 |
|  +---------------------------------------------------------------------------+  |
|  | public_html / docroot (Static Assets & Entrypoint)                        |  |
|  | - index.php (Laravel bootstrap entrypoint)                                |  |
|  | - .htaccess (Gzip/Brotli, Caching headers, Security Headers, Canonical)   |  |
|  | - /build/assets/*.js, *.css (Vite-compiled React 19 SPA bundles)          |  |
|  | - /storage/ (Symlink/copy to storage/app/public)                          |  |
|  | - /robots.txt, /sitemap.xml, /security.txt                                |  |
|  +-------------------------------------+-------------------------------------+  |
|                                        |                                        |
|  +-------------------------------------v-------------------------------------+  |
|  | Application Core (/home/USER/sheba - outside web root)                    |  |
|  |                                                                           |  |
|  | [ Laravel 12 HTTP & Middleware Pipeline ]                                 |  |
|  | - Security Headers, Session Fixation, CSRF, Rate Limiting                |  |
|  | - Blade Root Template (`app.blade.php`) with SSR Meta/OG/JSON-LD Schemas   |  |
|  |                                                                           |  |
|  | [ Inertia.js Bridge ]                                                     |  |
|  | - Public Controllers (Home, Services, Portfolio, Blog, Contact, Quote)   |  |
|  | - Admin Controllers (Dashboard, CRM Leads, CMS, Media, Settings, Users)   |  |
|  | - API / Action Controllers (AI Chat, Quote Wizard, Newsletter, Turnstile) |  |
|  |                                                                           |  |
|  | [ Domain & Services Layer ]                                               |  |
|  | - AiAssistantService (Claude API / Fallback Engine)                       |  |
|  | - QuoteCalculatorService (Indicative budget algorithms)                  |  |
|  | - LeadNotificationService (Queued SMTP Emails & WhatsApp links)          |  |
|  | - MediaConversionService (WebP/AVIF transformations)                     |  |
|  | - TwoFactorAuthService (TOTP RFC 6238 generation & verification)          |  |
|  |                                                                           |  |
|  | [ Database & Storage ]                                                    |  |
|  | - MariaDB/MySQL (Eloquent ORM, Spatie Permissions & Activity Log)         |  |
|  | - Local Storage Driver (S3-compatible disk abstraction)                   |  |
|  | - Database Queue (Processed by cPanel cron job `schedule:run`)            |  |
|  +---------------------------------------------------------------------------+  |
+---------------------------------------------------------------------------------+
```

---

## 2. Directory & Folder Structure

```
sheba_website/
├── app/
│   ├── Actions/                 # Reusable single-action domain classes
│   │   ├── Leads/               # CreateLeadAction, ConvertLeadAction
│   │   ├── Quotes/              # ProcessQuoteRequestAction
│   │   └── TwoFactor/           # GenerateSecretAction, VerifyCodeAction
│   ├── Console/Commands/        # Custom Artisan commands (Sitemap, Cleanup)
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/           # Admin SPA Inertia controllers
│   │   │   │   ├── DashboardController.php
│   │   │   │   ├── LeadController.php
│   │   │   │   ├── ServiceController.php
│   │   │   │   ├── ProjectController.php
│   │   │   │   ├── PostController.php
│   │   │   │   ├── PageBlockController.php
│   │   │   │   ├── TestimonialController.php
│   │   │   │   ├── ClientController.php
│   │   │   │   ├── TeamMemberController.php
│   │   │   │   ├── FaqController.php
│   │   │   │   ├── MediaController.php
│   │   │   │   ├── SettingController.php
│   │   │   │   ├── UserController.php
│   │   │   │   ├── ActivityLogController.php
│   │   │   │   ├── SecurityController.php
│   │   │   │   └── SubscriberController.php
│   │   │   ├── Auth/            # Admin authentication & 2FA controllers
│   │   │   │   ├── AuthenticatedSessionController.php
│   │   │   │   └── TwoFactorAuthenticatedSessionController.php
│   │   │   ├── Public/          # Public Inertia controllers with SEO injection
│   │   │   │   ├── HomeController.php
│   │   │   │   ├── ServiceController.php
│   │   │   │   ├── PortfolioController.php
│   │   │   │   ├── AboutController.php
│   │   │   │   ├── BlogController.php
│   │   │   │   ├── ContactController.php
│   │   │   │   ├── QuoteWizardController.php
│   │   │   │   ├── CareerController.php
│   │   │   │   ├── LegalController.php
│   │   │   │   └── DesignSystemController.php
│   │   │   └── Api/             # Rate-limited lightweight APIs
│   │   │       ├── ChatAssistantController.php
│   │   │       └── NewsletterController.php
│   │   ├── Middleware/          # SecurityHeaders, HandleInertiaRequests, TurnstileCheck
│   │   └── Requests/            # Form validation requests (Zod parity on backend)
│   ├── Models/                  # Eloquent models with relations, scopes, activity logging
│   ├── Policies/                # Spatie role-aware authorization policies
│   └── Services/                # AI, Quote, Media, Notification services
├── bootstrap/                   # Laravel 12 application bootstrap
├── config/                      # Application, auth, media, sanctum, services config
├── database/
│   ├── factories/               # Model factories for realistic test data
│   ├── migrations/              # Database schema migrations
│   └── seeders/                 # Complete production-ready seed content
├── docs/                        # Architecture, Decisions, Deployment docs
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   ├── DEPLOYMENT.md
│   └── SECURITY.md
├── public/                      # cPanel document root
│   ├── .htaccess                # Server rules, cache, gzip, security headers
│   ├── favicon.ico
│   ├── index.php
│   ├── robots.txt
│   └── security.txt
├── resources/
│   ├── css/
│   │   └── app.css              # Tailwind CSS v4 `@theme` tokens & custom utilities
│   ├── js/
│   │   ├── app.tsx              # Inertia client bootstrap
│   │   ├── ssr.tsx              # Optional SSR bootstrap (if enabled)
│   │   ├── components/
│   │   │   ├── 3d/              # Lazy-loaded Three.js canvas & fallback particles
│   │   │   │   ├── NeuralOrb.tsx
│   │   │   │   └── NeuralOrbFallback.tsx
│   │   │   ├── admin/           # Admin-specific components
│   │   │   │   ├── AdminNavbar.tsx
│   │   │   │   ├── AdminSidebar.tsx
│   │   │   │   ├── AdminMobileNav.tsx
│   │   │   │   ├── BottomSheet.tsx
│   │   │   │   ├── DataTable.tsx
│   │   │   │   ├── KanbanBoard.tsx
│   │   │   │   └── StatCard.tsx
│   │   │   ├── animated/        # Framer Motion & GSAP wrappers
│   │   │   │   ├── BentoGrid.tsx
│   │   │   │   ├── CursorGlow.tsx
│   │   │   │   ├── MagneticButton.tsx
│   │   │   │   ├── Marquee.tsx
│   │   │   │   ├── ProcessTimeline.tsx
│   │   │   │   └── TextGenerate.tsx
│   │   │   ├── public/          # Public-facing components
│   │   │   │   ├── AiChatWidget.tsx
│   │   │   │   ├── CommandPalette.tsx
│   │   │   │   ├── CookieConsent.tsx
│   │   │   │   ├── CyberThreatMap.tsx
│   │   │   │   ├── DeviceMockup.tsx
│   │   │   │   ├── LanguageSwitcher.tsx
│   │   │   │   ├── MegaMenu.tsx
│   │   │   │   ├── MobileStickyBar.tsx
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── ProjectCostWizard.tsx
│   │   │   │   ├── ServicesExplorer.tsx
│   │   │   │   ├── ThemeToggle.tsx
│   │   │   │   └── WhatsAppFloatingButton.tsx
│   │   │   └── ui/              # Radix/shadcn atomic primitives
│   │   │       ├── accordion.tsx
│   │   │       ├── alert-dialog.tsx
│   │   │       ├── badge.tsx
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── dropdown-menu.tsx
│   │   │       ├── input.tsx
│   │   │       ├── label.tsx
│   │   │       ├── sheet.tsx
│   │   │       ├── skeleton.tsx
│   │   │       ├── tabs.tsx
│   │   │       ├── textarea.tsx
│   │   │       └── toast.tsx
│   │   ├── hooks/               # useTheme, useReducedMotion, useWindowSize, useToast
│   │   ├── layouts/
│   │   │   ├── AdminLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   └── PublicLayout.tsx
│   │   ├── locales/             # i18n dictionaries (en.json, am.json)
│   │   ├── pages/               # Inertia page components
│   │   │   ├── Admin/
│   │   │   ├── Auth/
│   │   │   └── Public/
│   │   ├── types/               # TypeScript definitions
│   │   └── lib/                 # Utilities (cn, formatters, api, seo)
│   └── views/
│       └── app.blade.php        # Root Blade view with critical SSR metadata & no-FOUC script
├── routes/
│   ├── admin.php                # Admin route definitions
│   ├── api.php                  # Public API routes (Chat, Newsletter)
│   ├── auth.php                 # Authentication & 2FA routes
│   └── web.php                  # Public web routes
├── tests/
│   ├── Feature/                 # Feature tests for leads, auth, quote, admin
│   └── Unit/                    # Unit tests for quote pricing, SEO helpers
└── vite.config.ts               # Vite configuration with React, Inertia, Tailwind v4
```

---

## 3. Design Tokens (Tailwind CSS v4)

Tailwind v4 uses `@theme` variables directly in CSS. The Sheba Solutions design system balances Ethiopian royal heritage (Sheba Gold / Amber) with deep space cybernetic minimalism (Obsidian / Indigo) and vibrant tech highlights:

```css
@theme {
  /* Sheba Celestial Gold & Amber (Wisdom & Royalty) */
  --color-sheba-gold-50: #FFFBEB;
  --color-sheba-gold-100: #FEF3C7;
  --color-sheba-gold-200: #FDE68A;
  --color-sheba-gold-300: #FCD34D;
  --color-sheba-gold-400: #FBBF24;
  --color-sheba-gold-500: #F59E0B; /* Primary Brand Gold */
  --color-sheba-gold-600: #D97706; /* Accent Warm Amber */
  --color-sheba-gold-700: #B45309;
  --color-sheba-gold-800: #92400E;
  --color-sheba-gold-900: #78350F;

  /* Deep Space Obsidian & Indigo (Cyber Security & Engineering) */
  --color-sheba-obsidian-950: #070A10; /* Ultra-deep background */
  --color-sheba-obsidian-900: #0B0F19; /* Primary dark surface */
  --color-sheba-obsidian-800: #111827; /* Elevated card surface */
  --color-sheba-obsidian-700: #1E293B; /* Border & divider dark */
  --color-sheba-obsidian-600: #334155;

  /* Cyber Teal & Cyan Accents (AI & Data Intelligence) */
  --color-sheba-cyan-400: #22D3EE;
  --color-sheba-cyan-500: #06B6D4;
  --color-sheba-cyan-600: #0891B2;

  /* Typography */
  --font-display: "Space Grotesk", "Sora", sans-serif;
  --font-body: "Plus Jakarta Sans", "Inter", sans-serif;
  --font-ethiopic: "Noto Sans Ethiopic", sans-serif;

  /* Shadows & Glows */
  --shadow-gold-glow: 0 0 25px -5px rgba(245, 158, 11, 0.25);
  --shadow-cyan-glow: 0 0 25px -5px rgba(6, 182, 212, 0.25);
  --shadow-card-elevated: 0 20px 40px -15px rgba(0, 0, 0, 0.4);
}
```

---

## 4. Database Schema

The database model covers complete CMS flexibility, CRM leads management, quotes, analytics, and multilingual content:

```
users
├── id (BIGINT UNSIGNED, PK)
├── name (VARCHAR 255)
├── email (VARCHAR 255, UNIQUE)
├── password (VARCHAR 255, Argon2id)
├── role (ENUM: super_admin, admin, editor, sales)
├── two_factor_secret (TEXT, encrypted)
├── two_factor_recovery_codes (TEXT, encrypted)
├── two_factor_confirmed_at (TIMESTAMP, NULL)
├── remember_token (VARCHAR 100)
└── timestamps

services
├── id (BIGINT UNSIGNED, PK)
├── slug (VARCHAR 255, UNIQUE)
├── name (VARCHAR 255)
├── tagline (VARCHAR 255)
├── description (TEXT)
├── icon (VARCHAR 100)
├── illustration_type (VARCHAR 50)
├── features (JSON)
├── faqs (JSON)
├── tech_stack (JSON)
├── sort_order (INT, DEFAULT 0)
├── is_active (BOOLEAN, DEFAULT TRUE)
├── meta_title (VARCHAR 255)
├── meta_description (TEXT)
└── timestamps

projects
├── id (BIGINT UNSIGNED, PK)
├── slug (VARCHAR 255, UNIQUE)
├── title (VARCHAR 255)
├── client_name (VARCHAR 255)
├── category (VARCHAR 100) # healthcare, education, fitness, beauty, enterprise, ai
├── excerpt (TEXT)
├── challenge (LONGTEXT)
├── solution (LONGTEXT)
├── results (JSON)          # [{ "metric": "+140%", "label": "Retention" }]
├── tech_stack (JSON)       # ["Laravel", "React", "Python"]
├── live_url (VARCHAR 255)
├── is_featured (BOOLEAN, DEFAULT FALSE)
├── sort_order (INT, DEFAULT 0)
├── meta_title (VARCHAR 255)
├── meta_description (TEXT)
└── timestamps

project_media
├── id (BIGINT UNSIGNED, PK)
├── project_id (FK -> projects.id, CASCADE)
├── file_path (VARCHAR 255)
├── type (ENUM: screenshot, mockup, logo)
├── caption (VARCHAR 255)
├── sort_order (INT, DEFAULT 0)
└── timestamps

posts
├── id (BIGINT UNSIGNED, PK)
├── slug (VARCHAR 255, UNIQUE)
├── title (VARCHAR 255)
├── excerpt (TEXT)
├── content (LONGTEXT)      # Markdown / rich text
├── cover_image (VARCHAR 255)
├── author_id (FK -> users.id)
├── category (VARCHAR 100)
├── tags (JSON)
├── reading_time_minutes (INT)
├── is_published (BOOLEAN, DEFAULT FALSE)
├── published_at (TIMESTAMP, NULL)
├── meta_title (VARCHAR 255)
├── meta_description (TEXT)
└── timestamps

leads
├── id (BIGINT UNSIGNED, PK)
├── type (ENUM: contact, quote, ai_chat)
├── name (VARCHAR 255)
├── email (VARCHAR 255)
├── phone (VARCHAR 100)
├── company (VARCHAR 255)
├── service_interested (VARCHAR 100)
├── budget_range (VARCHAR 100)
├── timeline (VARCHAR 100)
├── message (TEXT)
├── metadata (JSON)         # Quote answers or chat conversation transcript
├── status (ENUM: new, contacted, qualified, won, lost)
├── assigned_to (FK -> users.id, NULL)
├── ip_address (VARCHAR 45)
└── timestamps

lead_notes
├── id (BIGINT UNSIGNED, PK)
├── lead_id (FK -> leads.id, CASCADE)
├── user_id (FK -> users.id)
├── note (TEXT)
└── timestamps

quote_requests
├── id (BIGINT UNSIGNED, PK)
├── lead_id (FK -> leads.id, CASCADE)
├── project_type (VARCHAR 100)
├── selected_features (JSON)
├── platform (JSON)         # ["web", "mobile", "cross-platform"]
├── estimated_min_usd (INT)
├── estimated_max_usd (INT)
├── estimated_min_etb (INT)
├── estimated_max_etb (INT)
├── timeline_weeks (INT)
└── timestamps

chat_sessions
├── id (BIGINT UNSIGNED, PK)
├── session_token (VARCHAR 64, UNIQUE)
├── visitor_name (VARCHAR 255, NULL)
├── visitor_email (VARCHAR 255, NULL)
├── visitor_phone (VARCHAR 100, NULL)
├── lead_id (FK -> leads.id, NULL)
├── ip_address (VARCHAR 45)
└── timestamps

chat_messages
├── id (BIGINT UNSIGNED, PK)
├── chat_session_id (FK -> chat_sessions.id, CASCADE)
├── sender_type (ENUM: visitor, bot, agent)
├── message (TEXT)
├── metadata (JSON)
└── timestamps

testimonials
├── id (BIGINT UNSIGNED, PK)
├── client_name (VARCHAR 255)
├── client_title (VARCHAR 255)
├── company_name (VARCHAR 255)
├── quote (TEXT)
├── rating (INT, DEFAULT 5)
├── avatar_url (VARCHAR 255)
├── is_featured (BOOLEAN, DEFAULT TRUE)
├── sort_order (INT, DEFAULT 0)
└── timestamps

clients
├── id (BIGINT UNSIGNED, PK)
├── name (VARCHAR 255)
├── logo_url (VARCHAR 255)
├── industry (VARCHAR 100)
├── website_url (VARCHAR 255)
├── is_featured (BOOLEAN, DEFAULT TRUE)
├── sort_order (INT, DEFAULT 0)
└── timestamps

team_members
├── id (BIGINT UNSIGNED, PK)
├── name (VARCHAR 255)
├── role (VARCHAR 255)
├── bio (TEXT)
├── photo_url (VARCHAR 255)
├── linkedin_url (VARCHAR 255)
├── twitter_url (VARCHAR 255)
├── sort_order (INT, DEFAULT 0)
└── timestamps

faqs
├── id (BIGINT UNSIGNED, PK)
├── category (VARCHAR 100)
├── question (VARCHAR 255)
├── answer (TEXT)
├── sort_order (INT, DEFAULT 0)
├── is_active (BOOLEAN, DEFAULT TRUE)
└── timestamps

page_blocks
├── id (BIGINT UNSIGNED, PK)
├── page_key (VARCHAR 100)  # home, about, services, etc.
├── section_key (VARCHAR 100) # hero, stats, cta
├── content (JSON)          # Key-value JSON editable in admin
└── timestamps

settings
├── id (BIGINT UNSIGNED, PK)
├── key (VARCHAR 100, UNIQUE)
├── value (TEXT)
├── group (VARCHAR 50)      # general, contact, seo, branding, integrations
└── timestamps

newsletter_subscribers
├── id (BIGINT UNSIGNED, PK)
├── email (VARCHAR 255, UNIQUE)
├── token (VARCHAR 64)
├── is_verified (BOOLEAN, DEFAULT FALSE)
├── unsubscribed_at (TIMESTAMP, NULL)
└── timestamps

activity_log
├── (Spatie activitylog schema)
```

---

## 5. Route Map

### Public Routes (`routes/web.php` & `routes/api.php`)
| Method | Route | Controller / Action | Description |
|---|---|---|---|
| GET | `/` | `HomeController@index` | Interactive Home Page with 3D/Fallback Hero |
| GET | `/services` | `ServiceController@index` | Interactive Services Explorer & Grid |
| GET | `/services/{slug}` | `ServiceController@show` | Dynamic Service Detail (Features, FAQs, Tech) |
| GET | `/portfolio` | `PortfolioController@index` | Filterable Portfolio Showcase with device mockups |
| GET | `/portfolio/{slug}` | `PortfolioController@show` | Deep Case Study Page with Results & Tech |
| GET | `/about` | `AboutController@index` | Company Story, Mission, Team & Timeline |
| GET | `/blog` | `BlogController@index` | Filterable Blog Insights with reading times |
| GET | `/blog/{slug}` | `BlogController@show` | Article View, TOC, Share, Related Articles |
| GET | `/contact` | `ContactController@index` | Contact Form, Interactive Info, WhatsApp Link |
| POST | `/contact` | `ContactController@submit` | Rate-limited Contact Lead Submission |
| GET | `/quote` | `QuoteWizardController@index` | Interactive Multi-step Cost Estimator Wizard |
| POST | `/quote` | `QuoteWizardController@submit`| Quote Lead submission & instant calculation |
| GET | `/careers` | `CareerController@index` | Culture, Perks, Open Opportunities |
| GET | `/privacy` | `LegalController@privacy` | Privacy Policy |
| GET | `/terms` | `LegalController@terms` | Terms of Service |
| GET | `/cookies` | `LegalController@cookies` | Cookie Policy |
| GET | `/design-system`| `DesignSystemController@index`| Dev token visualizer & component catalog |
| POST | `/api/chat/message`| `ChatAssistantController@send`| AI Assistant query with Claude/fallback |
| POST | `/api/newsletter`| `NewsletterController@subscribe`| Double-opt-in subscriber signup |
| GET | `/sitemap.xml` | `SitemapController@index` | Dynamic XML sitemap generator |
| GET | `/robots.txt` | `SeoController@robots` | Robots.txt generator |
| GET | `/.well-known/security.txt`| `SeoController@securityTxt`| Security disclosure policy |

### Admin Routes (`routes/admin.php` & `routes/auth.php`)
| Method | Route | Description |
|---|---|---|
| GET | `/admin/login` | Secure login interface with rate-limiting |
| POST | `/admin/login` | Session authentication |
| POST | `/admin/logout` | Session invalidation |
| GET | `/admin/two-factor-challenge` | 2FA verification challenge |
| POST | `/admin/two-factor-challenge` | 2FA token check |
| GET | `/admin` | Redirects to `/admin/dashboard` |
| GET | `/admin/dashboard` | Real-time KPIs, Leads velocity chart, Recent activity |
| GET, POST, PUT, DELETE | `/admin/leads/*` | CRM-lite table & Kanban pipeline, notes, CSV export |
| GET, POST, PUT, DELETE | `/admin/services/*`| Drag-and-drop ordering, rich CMS fields |
| GET, POST, PUT, DELETE | `/admin/portfolio/*`| Project showcase management, metrics, gallery |
| GET, POST, PUT, DELETE | `/admin/blog/*` | Rich text/Markdown post editor, scheduling |
| GET, PUT | `/admin/pages/*` | Visual Page Blocks CMS editor |
| GET, POST, PUT, DELETE | `/admin/testimonials/*` | Testimonials CRUD & reordering |
| GET, POST, PUT, DELETE | `/admin/clients/*` | Client logos & trust strip management |
| GET, POST, PUT, DELETE | `/admin/team/*` | Team profiles & credentials |
| GET, POST, PUT, DELETE | `/admin/faqs/*` | Category-based FAQ manager |
| GET, POST, DELETE | `/admin/media/*` | Media library with WebP/AVIF conversions |
| GET, PUT | `/admin/settings` | Company info, SEO, AI keys, branding colors |
| GET, POST, PUT, DELETE | `/admin/users/*` | User management & role assignment |
| GET | `/admin/activity-log` | Comprehensive audit trail of actions |
| GET | `/admin/security` | Active sessions, 2FA status, backup checks |
| GET | `/admin/subscribers` | Newsletter list & export |

---

## 6. Frontend Component Architecture

### Public Interactive Primitives & "Wow" Elements:
1. `NeuralOrb.tsx` / `NeuralOrbFallback.tsx`: Three.js / React Three Fiber interactive constellation canvas with graceful SVG fallback.
2. `ServicesExplorer.tsx`: Interactive bento cards with animated SVG/Canvas illustrations per service.
3. `DeviceMockup.tsx`: Realistic browser & mobile device frames displaying interactive/auto-scrolling product screenshots.
4. `AiChatWidget.tsx`: Floating "Ask Sheba AI" assistant with streaming/typing effect, lead capture, and WhatsApp transfer.
5. `ProjectCostWizard.tsx`: Multi-step interactive estimator (Service -> Scope -> Features -> Timeline -> Indicative Quote).
6. `ProcessTimeline.tsx`: Scroll-triggered progress line connecting Discover, Design, Build, Launch, and Support phases.
7. `CyberThreatMap.tsx`: Live decorative vector radar/threat map visualization for the Cyber Security page.
8. `CommandPalette.tsx`: Global `Cmd/Ctrl+K` searchable command menu for fast navigation across all pages and services.
9. `MobileStickyBar.tsx`: Thumb-friendly sticky bar on mobile screens with quick Call, WhatsApp, and Quote buttons.
10. `CursorGlow.tsx`: Subtle interactive cursor spotlight glow effect on desktop.

### Admin Mobile-First Components:
1. `AdminNavbar.tsx` & `AdminSidebar.tsx`: Desktop topbar + collapsible navigation.
2. `AdminMobileNav.tsx`: Bottom bar with high-frequency actions (Home, Leads, CMS, Settings).
3. `BottomSheet.tsx`: Slide-up drawer for mobile editing and filters.
4. `DataTable.tsx`: Responsive table that transforms into swipeable/tap-expanded card list on mobile.
5. `KanbanBoard.tsx`: Touch-friendly stage drag/tap pipeline for lead management.

---

## 7. Master Implementation Task List (Phases 0 to 7)

- [x] **Phase 0: Planning & Architectural Foundation**
  - [x] Create comprehensive architecture document (`docs/ARCHITECTURE.md`)
  - [x] Create architecture decisions record (`docs/DECISIONS.md`)
  - [x] Map database schema, routes, components, and cPanel constraints
  - [x] Prepare task checklist

- [ ] **Phase 1: Foundation Setup & Design System**
  - [ ] Initialize Laravel application & verify PHP/MySQL setup
  - [ ] Configure Inertia.js, React 19, TypeScript, Vite
  - [ ] Configure Tailwind CSS v4 design tokens in `resources/css/app.css`
  - [ ] Build accessible Radix/shadcn UI primitives
  - [ ] Build layout shells (`PublicLayout`, `AdminLayout`, `AuthLayout`)
  - [ ] Implement dark/light/system theme switcher with inline no-FOUC script
  - [ ] Implement i18n scaffolding (English + Amharic readiness)
  - [ ] Build `/design-system` preview page

- [ ] **Phase 2: Backend Architecture & Data Models**
  - [ ] Create migrations for all entities (Services, Projects, Leads, Quotes, etc.)
  - [ ] Create Eloquent models with relations, scopes, and casts
  - [ ] Create realistic seeders for all Sheba services and product lines
  - [ ] Configure Sanctum session auth, Argon2id, and TOTP 2FA
  - [ ] Implement Spatie roles & permissions policies
  - [ ] Implement security middleware (Strict CSP, HSTS, rate-limiting)
  - [ ] Add backend tests for critical paths

- [ ] **Phase 3: Public Website & Interactive "Wow" Features**
  - [ ] Home Page (Hero 3D/Fallback, Trust Marquee, Bento Services, Stats, Process)
  - [ ] Services Pages (Index + Dynamic Detail per Service)
  - [ ] Portfolio / Case Studies (Filterable Showcase, Device Mockups, Metrics)
  - [ ] About Page (Story, Mission/Vision, Team, Timeline)
  - [ ] Blog / Insights (Articles, Reading Time, TOC, Social Sharing)
  - [ ] Contact Page & Quote Wizard (Multi-step estimator)
  - [ ] Interactive Elements: Command Palette (`Cmd+K`), Cyber Threat Visualizer
  - [ ] Mobile navigation drawer, sticky CTA bar, WhatsApp floating button
  - [ ] SEO tags, JSON-LD schemas, XML Sitemap, robots.txt

- [ ] **Phase 4: Admin Panel (Mobile-First CMS & CRM)**
  - [ ] Admin Dashboard (KPI metrics, leads chart, activity stream)
  - [ ] Leads & Quotes CRM (Table/Cards, Kanban view, Notes, CSV export)
  - [ ] Services & Portfolio CMS (CRUD, Reordering, Feature lists)
  - [ ] Blog CMS (Rich text/Markdown editor, SEO fields)
  - [ ] Page Blocks CMS (Hero texts, stats, testimonials, FAQs)
  - [ ] Media Library (Upload, WebP preview, Alt-text)
  - [ ] System Settings & Activity Logs

- [ ] **Phase 5: Integrations & Advanced Features**
  - [ ] AI Assistant widget ("Ask Sheba AI") with Claude API / fallback
  - [ ] WhatsApp lead click-through & handoff integration
  - [ ] Cloudflare Turnstile bot protection & honeypot on public forms
  - [ ] Queued SMTP mailers for leads and notifications
  - [ ] GDPR-compliant cookie consent banner & analytics gating

- [ ] **Phase 6: Quality Assurance, Hardening & Accessibility**
  - [ ] Security hardening review (CSP, OWASP Top 10, file upload safety)
  - [ ] Accessibility review (WCAG 2.2 AA, keyboard navigation, focus rings)
  - [ ] Performance optimization (Vite bundle splitting, WebP assets, responsive srcset)
  - [ ] Multi-viewport testing (360px, 390px, 768px, 1024px, 1440px)
  - [ ] Run test suite (Pest/PHPUnit, Vitest, TypeScript check)

- [ ] **Phase 7: Deployment Pack & Final Report**
  - [ ] Generate comprehensive `DEPLOYMENT.md` for cPanel
  - [ ] Generate production `.htaccess` with gzip, caching, security headers
  - [ ] Provide GitHub Actions workflow (`deploy.yml`) and `.cpanel.yml`
  - [ ] Final project report with placeholders and next steps
