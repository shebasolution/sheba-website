<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Dynamic Favicon -->
    @php
        $isAppInstalled = \App\Services\Installer\InstallerState::isInstalled();
        $dbFavicon = $isAppInstalled && \Illuminate\Support\Facades\Schema::hasTable('settings')
            ? \App\Models\Setting::get('site_favicon', null)
            : null;
        $faviconUrl = $dbFavicon ? (str_starts_with($dbFavicon, 'http') ? $dbFavicon : asset(ltrim($dbFavicon, '/'))) : asset('favicon.ico');
    @endphp
    <link rel="icon" href="{{ $faviconUrl }}" id="app-favicon">
    <link rel="shortcut icon" href="{{ $faviconUrl }}">
    <link rel="apple-touch-icon" href="{{ $faviconUrl }}">

    <!-- Dynamic SEO metadata passed from Laravel controllers -->
    <title>{{ $meta['title'] ?? config('app.name', 'Sheba Solutions') . ' | Intelligent Software & Digital Systems' }}</title>
    <meta name="description" content="{{ $meta['description'] ?? 'Sheba Solutions builds intelligent software, ERP systems, AI engineering, cyber security, and data analytics for growing businesses in East Africa and globally.' }}">
    <meta name="keywords" content="{{ $meta['keywords'] ?? 'software development, ERP, agentic AI, cyber security, data analytics, Ethiopia, Africa tech, Sheba Solutions' }}">
    <link rel="canonical" href="{{ $meta['canonical'] ?? url()->current() }}">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="{{ $meta['og_type'] ?? 'website' }}">
    <meta property="og:url" content="{{ $meta['canonical'] ?? url()->current() }}">
    <meta property="og:title" content="{{ $meta['title'] ?? config('app.name', 'Sheba Solutions') }}">
    <meta property="og:description" content="{{ $meta['description'] ?? 'Intelligent software for growing businesses.' }}">
    <meta property="og:image" content="{{ $meta['og_image'] ?? asset('images/sheba-og-preview.jpg') }}">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $meta['title'] ?? config('app.name', 'Sheba Solutions') }}">
    <meta name="twitter:description" content="{{ $meta['description'] ?? 'Intelligent software for growing businesses.' }}">
    <meta name="twitter:image" content="{{ $meta['og_image'] ?? asset('images/sheba-og-preview.jpg') }}">

    <!-- JSON-LD Structured Data Schema -->
    <script type="application/ld+json">
        {!! json_encode($schemaJsonLd ?? [
            '@'.'context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => 'Sheba Solutions',
            'url' => 'https://shebasolution.com',
            'logo' => 'https://shebasolution.com/images/sheba-logo.svg',
            'description' => 'Intelligent software, ERP, agentic AI, cyber security, and cloud systems for modern enterprises.',
            'contactPoint' => [
                '@type' => 'ContactPoint',
                'telephone' => '+251911000000',
                'contactType' => 'Customer Service',
                'areaServed' => ['ET', 'KE', 'AE', 'US', 'GB'],
                'availableLanguage' => ['English', 'Amharic']
            ]
        ], JSON_UNESCAPED_SLASHES) !!}
    </script>

    <!-- Self-hosted / Optimized Fonts (Space Grotesk + Plus Jakarta Sans + Noto Sans Ethiopic) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">

    <!-- Dynamic Branding & Anti-FOUC inline theme script -->
    @php
        $hasSettingsTable = $isAppInstalled && \Illuminate\Support\Facades\Schema::hasTable('settings');
        $dbBrandColor = $hasSettingsTable ? \App\Models\Setting::get('primary_brand_color', '#107f77') : '#107f77';
        $dbBrandTextColor = $hasSettingsTable ? \App\Models\Setting::get('primary_button_text_color', '#ffffff') : '#ffffff';
        $dbDefaultTheme = $hasSettingsTable ? \App\Models\Setting::get('default_theme', 'system') : 'system';
    @endphp
    <style id="sheba-brand-vars">
        :root {
            --brand-primary: {{ $dbBrandColor }};
            --brand-glow: {{ $dbBrandColor }}40;
            --brand-text: {{ $dbBrandTextColor }};
            --brand-foreground: {{ $dbBrandTextColor }};
            --header-bg: color-mix(in srgb, {{ $dbBrandColor }} 6%, rgba(255, 255, 255, 0.94));
            --header-bg-scrolled: color-mix(in srgb, {{ $dbBrandColor }} 10%, rgba(255, 255, 255, 0.98));
            --header-border: color-mix(in srgb, {{ $dbBrandColor }} 18%, rgba(226, 232, 240, 0.7));
        }
        .dark {
            --header-bg: color-mix(in srgb, {{ $dbBrandColor }} 10%, rgba(7, 10, 16, 0.92));
            --header-bg-scrolled: color-mix(in srgb, {{ $dbBrandColor }} 15%, rgba(7, 10, 16, 0.98));
            --header-border: color-mix(in srgb, {{ $dbBrandColor }} 22%, rgba(30, 41, 59, 0.7));
        }
    </style>
    <script>
        (function() {
            try {
                const storedTheme = localStorage.getItem('sheba_theme') || '{{ $dbDefaultTheme }}';
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const isDark = storedTheme === 'dark' || ((!storedTheme || storedTheme === 'system') && systemPrefersDark);
                if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                }
                const activeBrand = localStorage.getItem('sheba_brand_color') || '{{ $dbBrandColor }}';
                if (activeBrand) {
                    const root = document.documentElement;
                    root.style.setProperty('--brand-primary', activeBrand);
                    root.style.setProperty('--brand-glow', activeBrand + '40');

                    const savedTextColor = localStorage.getItem('sheba_brand_text_color') || '{{ $dbBrandTextColor }}';
                    const cleanHex = activeBrand.replace('#', '');
                    const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
                    const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
                    const b = parseInt(cleanHex.substring(4, 6), 16) || 0;
                    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
                    const autoFg = yiq >= 140 ? '#0f172a' : '#ffffff';
                    const finalFg = savedTextColor || autoFg;
                    root.style.setProperty('--brand-text', finalFg);
                    root.style.setProperty('--brand-foreground', finalFg);

                    root.style.setProperty('--brand-50', 'color-mix(in srgb, ' + activeBrand + ' 10%, white)');
                    root.style.setProperty('--brand-100', 'color-mix(in srgb, ' + activeBrand + ' 20%, white)');
                    root.style.setProperty('--brand-200', 'color-mix(in srgb, ' + activeBrand + ' 35%, white)');
                    root.style.setProperty('--brand-300', 'color-mix(in srgb, ' + activeBrand + ' 55%, white)');
                    root.style.setProperty('--brand-400', 'color-mix(in srgb, ' + activeBrand + ' 75%, white)');
                    root.style.setProperty('--brand-500', activeBrand);
                    root.style.setProperty('--brand-600', 'color-mix(in srgb, ' + activeBrand + ' 85%, black)');
                    root.style.setProperty('--brand-700', 'color-mix(in srgb, ' + activeBrand + ' 70%, black)');
                    root.style.setProperty('--brand-800', 'color-mix(in srgb, ' + activeBrand + ' 50%, black)');
                    root.style.setProperty('--brand-900', 'color-mix(in srgb, ' + activeBrand + ' 30%, black)');
                    root.style.removeProperty('--header-bg');
                    root.style.removeProperty('--header-bg-scrolled');
                    root.style.removeProperty('--header-border');
                }
            } catch (e) {}
        })();
    </script>

    <!-- Subfolder & Base URL runtime resolution -->
    <script>
        window.__BASE_PATH__ = "{{ rtrim(request()->getBaseUrl(), '/') }}";
        window.__BASE_URL__ = "{{ rtrim(url('/'), '/') }}";
    </script>

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="font-body antialiased bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 selection:bg-amber-500 selection:text-white transition-colors duration-200">
    @inertia
</body>
</html>
