# Claude Code Master Prompt: Sheba Solutions Website

Copy everything below the line into Claude Code in an empty project folder.

---

## ROLE

You are a senior full-stack engineer, UI/UX designer and DevOps specialist. Build a production-ready, highly dynamic, interactive and visually striking website plus admin panel for **Sheba Solutions**. Work autonomously in phases, make sensible decisions, and report what you decided. Ask me questions only when a decision is truly blocking.

## 1. COMPANY CONTEXT

**Company:** Sheba Solutions
**Domain:** shebasolution.com (hosted on **cPanel shared/VPS hosting**)
**Tagline (suggest 3 options, default to the first):**
1. "Intelligent software for growing businesses."
2. "We build the systems that run your business."
3. "From ideas to intelligent systems."

**Services:**
- Custom Software Solutions
- ERP Systems
- Digital Marketing
- Cyber Security
- AI Engineering (including Agentic AI)
- Data Analytics
- "and more soon" (design the system so new services can be added from the admin panel with no code changes)

**Portfolio / product lines (each needs its own case-study page):**
- Sheba Pharmacy (pharmacy management)
- Sheba School (school management)
- Sheba Gym (gym management)
- Sheba Beauty Salon (salon booking and management)
- Corporate Websites
- Sheba ERP
- AI Integration
- Agentic AI solutions
- Data Analytics dashboards
- more to be added later (admin-managed)

**Audience:** SMEs, clinics and pharmacies, schools, gyms, salons, corporates and NGOs, mainly in Ethiopia and East Africa, with international reach. Pricing and contact may include ETB and USD. English first, with **i18n scaffolding ready** for Amharic (and optionally Arabic, so plan RTL support).

## 2. TECH STACK (cPanel-optimised, do not deviate without justification)

cPanel hosting reliably runs **PHP + MySQL**, while Node.js hosting is inconsistent. Use a stack that needs **no Node process on the server**.

**Backend**
- **Laravel 12** (PHP 8.3), MySQL/MariaDB
- Laravel Sanctum (session auth for the admin SPA), Laravel Fortify-style 2FA (TOTP)
- Spatie packages: `laravel-permission` (roles), `laravel-medialibrary` (uploads, image conversions to WebP/AVIF), `laravel-activitylog`, `laravel-sitemap`, `laravel-translatable` (or equivalent for multilingual content)
- Queue driver: `database`, run through a **cPanel cron job** (`schedule:run` every minute)
- Mail via SMTP (cPanel mailbox) with queued sending
- File storage on local disk with a clean abstraction (S3-ready)

**Frontend (public site and admin, one codebase)**
- **Inertia.js + React 19 + TypeScript** (Vite build)
- **Tailwind CSS v4** + **shadcn/ui** (Radix primitives) for accessible components
- **Framer Motion** for UI animation, **GSAP + ScrollTrigger** for scroll storytelling, **Lenis** for smooth scrolling (respect `prefers-reduced-motion`)
- **React Three Fiber / Three.js** (lazy-loaded, desktop and capable devices only) for ONE hero visual, e.g. an animated 3D network or neural-grid orb, with a lightweight CSS/SVG fallback on low-power and mobile devices
- **TanStack Query**, **React Hook Form + Zod** for forms, **Recharts** for admin charts, **Lucide** icons
- `next-themes`-style dark mode implemented manually (class strategy)

**SEO note:** Because Inertia is client-rendered, compensate with: server-rendered `<title>`/meta/Open Graph/JSON-LD injected by Laravel in the Blade root view for every public route, a generated sitemap and robots.txt, clean URLs, and pre-rendered critical content in the initial HTML for key pages (home, services, contact). If you judge **Inertia SSR** unworkable on cPanel (it likely is), do not use it. Document the SEO strategy.

**Build and deploy:** Build assets locally or in GitHub Actions (`npm run build`), never on the server. Deploy via cPanel Git Version Control (`.cpanel.yml`) or a GitHub Actions FTP/SSH deploy.

## 3. NON-NEGOTIABLE REQUIREMENTS

1. **Mobile-first everywhere**: design at 360px first, then scale up to tablet and desktop. This applies to both the public site AND the admin panel (admin tables become card lists on mobile, with bottom sheets and a thumb-friendly bottom nav).
2. **Dark mode**: light, dark and system options with a toggle, persisted in localStorage and cookie, no flash of wrong theme (inline script in `<head>`), with a tested palette for both modes (WCAG AA contrast).
3. **Performance**: Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO on mobile for the home page. LCP < 2.5s, CLS < 0.1, INP < 200ms. Code-split by route, lazy-load heavy sections (3D, charts), responsive images with `srcset`, WebP/AVIF, font subsetting with `font-display: swap`, and aggressive caching headers through `.htaccess`.
4. **Accessibility**: WCAG 2.2 AA, semantic HTML, keyboard navigation, visible focus, ARIA only where needed, reduced-motion support, and alt text enforced in the admin.
5. **Security (cyber security is a service we sell, so the site must model best practice)**:
   - HTTPS only, HSTS, strict CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` (via middleware and `.htaccess`)
   - Rate limiting on login, contact and any public form; honeypot + Cloudflare Turnstile (or hCaptcha) on forms
   - Argon2id hashing, 2FA for admins, session fixation protection, login throttling, optional IP/activity logging
   - Input validation with Form Requests, output escaping, CSRF everywhere, mass-assignment protection, parameterised queries only
   - Secure file uploads (MIME and extension allowlist, size limits, randomised names, no execution in upload dirs)
   - `.env` and `storage` never web-accessible, with a correct document root setup (see Deployment)
   - Role-based permissions (Super Admin, Admin, Editor, Sales) with policies on every resource
   - Audit log of admin actions, and a `security.txt`
6. **Code quality**: strict TypeScript, ESLint + Prettier, Laravel Pint, PHPStan/Larastan (level 6+), Pest tests for backend critical paths, and Vitest + Testing Library for key components. Conventional commits and a clean folder structure.
7. **Clean, original design**: no generic template look, and no stock-looking gradients on white.

## 4. DESIGN DIRECTION

Aim for a **premium, futuristic-but-trustworthy tech brand**. Reference feel: Linear, Vercel, Stripe, Framer, with an African-rooted identity.

- **Brand concept:** "Sheba" evokes Ethiopian heritage (the Queen of Sheba: wisdom, wealth, royalty). Blend it subtly with modern tech: a refined geometric or constellation motif, rich gold/amber accents against deep indigo/near-black, with clean light-mode neutrals. Propose the final palette as CSS variables (design tokens) and show it in a `/design-system` dev page. Create a simple SVG logo/wordmark placeholder I can replace.
- **Typography:** one expressive display font (e.g. "Space Grotesk", "Sora" or "Clash Display") plus a highly readable body font (e.g. "Inter" or "Plus Jakarta Sans"). Self-host the fonts. If Amharic is enabled, include Noto Sans Ethiopic.
- **Visual language:** glassmorphism used sparingly, soft glow, bento-grid layouts, animated gradient mesh, subtle grain, gold-accented borders, and large confident typography.
- **Motion:** purposeful, not noisy. Scroll-triggered reveals, magnetic buttons, card tilt/spotlight hover (cursor-follow glow on desktop), animated counters, marquee for client logos, parallax, a page-transition effect, and a custom cursor on desktop only. All of it is disabled or simplified under reduced-motion and on mobile.
- **Interactive "wow" elements (build these):**
  1. Hero with an animated 3D/particle network visual and a typed or rotating headline of services.
  2. **Interactive services explorer**: tabbed/bento cards that expand with an animated illustration per service.
  3. **Portfolio showcase** with filter chips (Healthcare, Education, Fitness, Beauty, Enterprise, AI) and live-looking **product mockups** (device frames with auto-scrolling screenshots).
  4. **AI chat assistant widget** (a floating "Ask Sheba AI" bubble) backed by a Laravel endpoint that calls the Claude API (key in `.env`, with rate limiting, a system prompt scoped to Sheba's services, lead capture and a human-handoff to WhatsApp). Build it so the model/provider is configurable.
  5. **Project cost estimator / quote wizard**: a multi-step form (service, size, features, timeline) that shows an indicative range and submits a lead to the admin.
  6. Animated **process timeline** (Discover, Design, Build, Launch, Support).
  7. **Tech stack and trust** section, stats counters, testimonials carousel, FAQ accordion, and a CTA band.
  8. **Cyber-security live "threat map"-style decorative visual** on the Cyber Security page (decorative only, with no real data claims).
  9. Cmd/Ctrl+K **command palette** for site search and navigation (public site).
  10. Floating WhatsApp/Telegram/call buttons, and a mobile sticky CTA bar.

## 5. PUBLIC SITE: PAGES AND SECTIONS

- **Home:** hero, trust strip (client logos), services bento, featured portfolio, "why Sheba" (differentiators), AI/agentic spotlight, process, stats, testimonials, blog highlights, CTA, footer
- **Services** (index + one dynamic page per service): overview, features, benefits, tech used, process, FAQs, related projects, CTA (ERP, Software, Digital Marketing, Cyber Security, AI Engineering, Agentic AI, Data Analytics)
- **Portfolio/Products** (index with filters + case-study pages): problem, solution, features, screenshots/mockups, tech, results/metrics, demo-request CTA
- **About:** story, mission/vision/values, team, timeline
- **Blog/Insights:** categories, tags, reading time, TOC, share buttons, related posts, RSS, and Markdown/rich-text editor in admin
- **Careers** (optional toggle), **Contact** (form, map, hours, WhatsApp, email), **Request a Demo / Get a Quote**
- **Legal:** Privacy, Terms, Cookie policy and a cookie consent banner (GDPR-style, consent-gated analytics)
- Custom 404/500 pages with on-brand animation
- Language switcher (EN now, AM-ready), theme toggle, and a sticky blur navbar with a mega-menu on desktop and a full-screen animated drawer on mobile

## 6. ADMIN PANEL (mobile-first, same design system, dark mode)

Route: `/admin` (login at `/admin/login`, with 2FA).

Modules:
- **Dashboard:** KPI cards, leads chart, traffic and conversion summary, recent activity, quick actions
- **Leads/Inquiries CRM-lite:** contact, quote and AI-chat leads, with status pipeline (New, Contacted, Qualified, Won, Lost), assignment, notes, tags, CSV export, email reply templates and kanban view
- **Services CMS:** CRUD, ordering (drag and drop), icon/illustration, features, FAQs, SEO fields
- **Portfolio CMS:** CRUD, galleries, metrics, tech tags, categories, featured flag
- **Blog CMS:** rich text/Markdown editor, drafts and scheduling, categories and tags, SEO preview
- **Pages & Sections editor:** edit homepage content blocks (hero text, stats, testimonials, FAQs, CTA) without code
- **Testimonials, Clients/logos, Team members, FAQs**
- **Media library** (upload, crop, auto WebP/AVIF, alt text)
- **Settings:** company info, contact details, social links, SEO defaults, brand colors/logo, analytics IDs, SMTP test, AI assistant config, maintenance mode, language management
- **Users & Roles**, **Activity log**, **Security** page (sessions, 2FA, backup reminders)
- **Newsletter subscribers** (double opt-in) with export
- Global search, bulk actions, optimistic UI, toasts, skeleton loaders and empty states

Admin mobile UX: bottom tab bar, swipeable cards, bottom-sheet forms, large touch targets (44px+), and offline-tolerant form drafts.

## 7. DATA MODEL (propose, then implement migrations and seeders)

Users, Roles/Permissions, Services, ServiceFeatures, Projects (portfolio), ProjectMedia, Categories, Tags, Posts, Testimonials, Clients, TeamMembers, Faqs, Leads, LeadNotes, QuoteRequests, ChatSessions/ChatMessages, NewsletterSubscribers, PageBlocks (JSON content), Settings (key/value), Translations, ActivityLog, Media. Add indexes, soft deletes where sensible, and slugs with uniqueness.

**Seed realistic placeholder content** for all services and portfolio lines listed above (professional copy, with clearly marked placeholder metrics and images) so the site looks complete on first run. Generate tasteful abstract SVG/gradient illustrations instead of stock photos.

## 8. SEO, ANALYTICS & MARKETING

- Per-page meta/OG/Twitter cards, JSON-LD (Organization, WebSite, Service, Article, FAQPage, BreadcrumbList), canonical URLs, hreflang, XML sitemap, robots.txt, and dynamic OG image generation if feasible
- Google Analytics 4 / Plausible (consent-gated), Search Console verification field, Meta Pixel optional
- Conversion tracking events (form submit, WhatsApp click, quote completed)
- Core Web Vitals reporting to the admin dashboard (lightweight)

## 9. cPanel DEPLOYMENT PLAN (must be delivered and documented)

1. **Directory layout** (secure): app code in `/home/USER/sheba/` (outside `public_html`), with the contents of Laravel's `public/` going into `public_html/` (or the subdomain's docroot), and `index.php` paths updated accordingly. Provide the exact file edits.
2. `.htaccess` for HTTPS redirect, www/non-www canonicalisation, gzip/Brotli, caching, security headers, and blocking dotfiles.
3. cPanel steps: create the MySQL DB and user, select PHP 8.3 in MultiPHP Manager (enable required extensions: `mbstring`, `intl`, `gd`/`imagick`, `pdo_mysql`, `fileinfo`, `zip`), set up SSL (AutoSSL/Let's Encrypt), email accounts, and the cron job: `* * * * * /usr/local/bin/php /home/USER/sheba/artisan schedule:run >> /dev/null 2>&1`
4. Deployment script/checklist: `composer install --no-dev --optimize-autoloader`, `php artisan migrate --force`, `config:cache`, `route:cache`, `view:cache`, `storage:link` alternative (symlink or copy script for shared hosts that block symlinks), and permissions.
5. **GitHub Actions workflow** that builds assets, runs tests and deploys to cPanel (SSH rsync or FTPS), plus the `.cpanel.yml` alternative.
6. Backups (cPanel + a scheduled DB dump), a rollback procedure and a post-deploy smoke-test checklist.
7. Provide a `DEPLOYMENT.md` for non-developers, with every click and command.

## 10. WORKFLOW (follow in order, and commit after each phase)

**Phase 0: Plan.** Present a short architecture doc: folder structure, design tokens, DB schema, route map, and component list. Create a task list. Proceed unless something is blocking.
**Phase 1: Foundation.** Laravel + Inertia + React + TS + Tailwind v4 + shadcn, linting, CI, env setup, design tokens, dark mode, layout shells (public and admin), i18n scaffolding.
**Phase 2: Backend.** Migrations, models, policies, seeders, API/Inertia controllers, auth + 2FA, media handling, security middleware, tests.
**Phase 3: Public site.** Build all pages and the interactive "wow" elements, SEO and performance work.
**Phase 4: Admin.** All modules, mobile UX, charts, CRM, settings.
**Phase 5: AI assistant + quote wizard + integrations** (mail, Turnstile, analytics, WhatsApp).
**Phase 6: Hardening.** Security review, accessibility audit (axe), Lighthouse mobile runs, cross-browser checks (Chrome, Safari iOS, Firefox, Samsung Internet), and test at 360, 390, 768, 1024 and 1440 widths. Fix everything found.
**Phase 7: Deployment pack.** `DEPLOYMENT.md`, CI/CD, `.env.example`, cPanel `.htaccess`, backup and rollback docs, and a `README.md` with the admin guide and how to add a new service or portfolio item.

## 11. DEFINITION OF DONE

- Runs locally with `composer install && npm install && php artisan migrate --seed && npm run dev`
- Production build deploys to cPanel following `DEPLOYMENT.md` with no Node on the server
- All requirements in sections 3 to 9 verified, with a final report listing: Lighthouse scores, test results, accessibility results, known limitations and recommended next steps
- No placeholder "lorem ipsum" in the shipped seed content, no console errors, no broken links, and no secrets committed

## 12. THINGS TO ASK ME AT THE END (do not block on these)

Logo and brand colors, real contact details and social links, real client logos and testimonials, final Amharic copy, WhatsApp number, and AI assistant API key setup.

Begin with Phase 0 now.
