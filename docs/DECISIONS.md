# Architectural Decisions Record (ADR) - Sheba Solutions

## ADR-001: Architecture & Server-Side Rendering (SSR) Strategy for cPanel
- **Context:** The site must deploy smoothly to cPanel shared/VPS hosting where running a continuous Node.js daemon is unreliable, resource-capped, or disallowed.
- **Decision:** Client-rendered Inertia.js (React 19 + TypeScript + Tailwind CSS v4) compiled into static assets (`public/build`) via local/CI Vite build. SEO is guaranteed through server-rendered Blade root view tags (`<title>`, meta descriptions, Open Graph, Twitter cards, JSON-LD schemas, canonical links, hreflang) dynamically injected by Laravel controllers. Critical content (H1s, service summaries, structured data) is rendered in the initial Blade HTML shell before React hydration for search bot crawlers that disable JavaScript.
- **Status:** Approved.

## ADR-002: Design System & Color Tokens
- **Context:** Sheba Solutions blends Ethiopian heritage (Queen of Sheba: wisdom, wealth, celestial majesty) with high-tech futurism (Linear, Stripe, Vercel).
- **Decision:** Primary accent is Sheba Gold/Amber (`#F59E0B`, `#D97706`) grounded against Obsidian Deep Indigo (`#070A10`, `#0D111C`, `#111827`) and subtle Cyan/Teal tech highlights (`#06B6D4`). Modern typography pairs `Space Grotesk` (display/headings) and `Plus Jakarta Sans` / `Inter` (body), with `Noto Sans Ethiopic` for Amharic i18n support.
- **Status:** Approved.

## ADR-003: Mobile-First Approach for Both Public Site and Admin Panel
- **Context:** The master specification non-negotiably requires mobile-first at 360px minimum width for both the public site and admin panel.
- **Decision:** The admin panel implements a mobile bottom-nav bar, card-list view for data tables on `<768px`, slide-up bottom sheets for editing/details, and touch targets >= 44px. Desktop expands into a collapsible sidebar, full data tables, and modal dialogs.
- **Status:** Approved.

## ADR-004: 3D Hero Visual Graceful Degradation
- **Context:** Master spec requests an animated 3D particle/neural network hero, but must achieve Lighthouse 95+ and run reliably on low-end mobile devices.
- **Decision:** Lazy-load Three.js / React Three Fiber canvas only on desktop devices with `window.matchMedia('(min-width: 1024px)')` and hardware concurrency checks. On mobile, low-power devices, or when `prefers-reduced-motion` is active, render an ultra-lightweight, hardware-accelerated SVG/CSS animated mesh or particle canvas with zero bundle drag.
- **Status:** Approved.

## ADR-005: AI Assistant Provider & Rate Limiting
- **Context:** Floating "Ask Sheba AI" widget requires configurable AI backend with lead capture, rate limiting, and WhatsApp human handoff.
- **Decision:** Implement a modular `AiAssistantService` in Laravel supporting Claude (Anthropic API) and fallback mock responses with system prompts scoped to Sheba's offerings. Rate limit public requests via IP and session throttle (e.g. 5 requests / min per IP). Automatically record conversations as `ChatSessions` and flag leads for CRM ingestion.
- **Status:** Approved.

## ADR-006: 2FA & Authentication for Admin
- **Context:** Cyber security is a core Sheba service; the site must exemplify top-tier security standards.
- **Decision:** Session-based Laravel Sanctum authentication with Argon2id password hashing, rate-limited login, TOTP (Google Authenticator / standard RFC 6238) two-factor authentication, session fixation prevention, and granular Spatie permission policies.
- **Status:** Approved.

## ADR-007: Static Vite Bundling for Zero-Node Production Deployment
- **Context:** cPanel hosting does not support reliable Node.js daemon processes.
- **Decision:** All Inertia.js React views are compiled statically during local/CI build into `public/build`. Web server serves static `.js` and `.css` bundles through Apache with Brotli/gzip and long-term cache headers. No Node process is executed on the hosting server.
- **Status:** Implemented & Verified.

## ADR-008: Two-Tier Resilient AI Assistant Architecture
- **Context:** Public AI chat widget needs to provide reliable responses even when an Anthropic API key has not yet been supplied or when international payment/network issues occur.
- **Decision:** Implement a dual-tier response engine in `ChatAssistantController`. When `CLAUDE_API_KEY` is provided, requests route to `claude-3-5-sonnet` with an enterprise system prompt. If absent or unreachable, the system automatically falls back to an intelligent rule-based domain keyword engine covering ERP, AI, Pricing, and Security, and offers WhatsApp escalation.
- **Status:** Implemented & Verified.

## ADR-009: CRM Kanban Pipeline & Multi-Step Quote Calculator Mechanics
- **Context:** Inquiries from public contact forms, the interactive cost wizard, and AI chat need to flow into a single unified pipeline.
- **Decision:** Store all incoming commercial interactions as `Lead` records in MySQL with polymorphic `type` ('contact', 'quote', 'ai_chat') and status lifecycle ('new', 'contacted', 'qualified', 'won', 'lost'). Support both a dense desktop Table and a mobile-friendly Kanban drag/update view with internal notes and CSV export.
- **Status:** Implemented & Verified.

## ADR-010: SVG QR Code Generation & Non-Destructive TOTP 2FA
- **Context:** Generating PNG QR codes requires external ImageMagick / GD extensions or remote Google Chart APIs, which leaks secrets or fails on minimal PHP containers.
- **Decision:** Use `BaconQrCode` with the `SvgImageBackEnd` renderer to output pure vector SVG markup directly inline in the browser. Store encrypted secrets in database using Laravel's `Crypt` facade.
- **Status:** Implemented & Verified.

