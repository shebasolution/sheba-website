<?php

namespace App\Http\Middleware;

use App\Models\Announcement;
use App\Models\Product;
use App\Models\Project;
use App\Models\Service;
use App\Models\Setting;
use App\Services\Installer\InstallerState;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        if (! InstallerState::isInstalled()) {
            return array_merge(parent::share($request), [
                'installed' => false,
                'auth' => ['user' => null],
                'flash' => [
                    'success' => fn () => $request->session()->get('success'),
                    'error' => fn () => $request->session()->get('error'),
                    'info' => fn () => $request->session()->get('info'),
                ],
                'company' => [
                    'name' => config('app.name', 'Sheba Solutions'),
                    'tagline' => 'Software Engineering & Digital Transformation',
                    'brand_color' => '#107f77',
                    'brand_text_color' => '#ffffff',
                    'default_theme' => 'system',
                    'ai_enabled' => false,
                ],
                'navigation' => [
                    'hasPortfolio' => false,
                    'services' => [],
                    'products' => [],
                    'announcements' => [],
                ],
                'locale' => app()->getLocale(),
            ]);
        }

        $hasSettings = Schema::hasTable('settings');

        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'role' => $request->user()->role ?? 'admin',
                    'two_factor_enabled' => ! empty($request->user()->two_factor_confirmed_at),
                ] : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'info' => fn () => $request->session()->get('info'),
            ],
            'company' => [
                'name' => fn () => $hasSettings
                    ? Setting::get('company_name', 'Sheba Solutions')
                    : 'Sheba Solutions',
                'tagline' => fn () => $hasSettings
                    ? Setting::get('company_tagline', 'Intelligent software for growing businesses.')
                    : 'Intelligent software for growing businesses.',
                'logo' => fn () => $hasSettings && Setting::get('site_logo')
                    ? (str_starts_with(Setting::get('site_logo'), 'http')
                        ? Setting::get('site_logo')
                        : url(ltrim(Setting::get('site_logo'), '/')))
                    : null,
                'favicon' => fn () => $hasSettings && Setting::get('site_favicon')
                    ? (str_starts_with(Setting::get('site_favicon'), 'http')
                        ? Setting::get('site_favicon')
                        : url(ltrim(Setting::get('site_favicon'), '/')))
                    : null,
                'taglines' => [
                    'Intelligent software for growing businesses.',
                    'Software systems, ERP & practical AI solutions.',
                    'Built for real operations and lasting growth.',
                ],
                'currentTagline' => 'Intelligent software for growing businesses.',
                'phone' => fn () => $hasSettings
                    ? (Setting::get('contact_phone') ?: config('services.company.phone', '+251 911 000 000'))
                    : config('services.company.phone', '+251 911 000 000'),
                'email' => fn () => $hasSettings
                    ? (Setting::get('contact_email') ?: config('services.company.email', 'contact@shebasolution.com'))
                    : config('services.company.email', 'contact@shebasolution.com'),
                'whatsapp' => fn () => $hasSettings
                    ? (Setting::get('contact_whatsapp') ?: Setting::get('whatsapp_number') ?: config('services.whatsapp.number', '+251911000000'))
                    : config('services.whatsapp.number', '+251911000000'),
                'address' => fn () => $hasSettings
                    ? (Setting::get('office_address') ?: 'Bole Sub-City, Addis Ababa, Ethiopia')
                    : 'Bole Sub-City, Addis Ababa, Ethiopia',
                'domain' => fn () => $hasSettings
                    ? (Setting::get('domain') ?: 'shebasolution.com')
                    : 'shebasolution.com',
                'brand_color' => fn () => $hasSettings
                    ? Setting::get('primary_brand_color', '#107f77')
                    : '#107f77',
                'brand_text_color' => fn () => $hasSettings
                    ? Setting::get('primary_button_text_color', '#ffffff')
                    : '#ffffff',
                'default_theme' => fn () => $hasSettings
                    ? Setting::get('default_theme', 'system')
                    : 'system',
                'hero_typewriter_effect' => fn () => $hasSettings
                    ? (Setting::get('hero_typewriter_effect', '1') === '1' || Setting::get('hero_typewriter_effect') === 'true')
                    : true,
                'ai_enabled' => fn () => $hasSettings
                    ? (Setting::get('ai_assistant_enabled', '1') === '1' || Setting::get('ai_assistant_enabled') === 'true')
                    : true,
                'social' => fn () => $hasSettings ? [
                    'linkedin' => Setting::get('social_linkedin', ''),
                    'twitter' => Setting::get('social_twitter', ''),
                    'facebook' => Setting::get('social_facebook', ''),
                    'telegram' => Setting::get('social_telegram', ''),
                    'github' => Setting::get('social_github', ''),
                ] : [],
            ],
            'navigation' => [
                'hasPortfolio' => fn () => Schema::hasTable('projects') && Project::count() > 0,
                'services' => fn () => Schema::hasTable('services')
                    ? Service::active()->take(6)->get(['id', 'slug', 'name', 'tagline', 'icon'])
                    : [],
                'products' => fn () => Schema::hasTable('products')
                    ? Product::published()->take(8)->get(['id', 'slug', 'name', 'category'])
                    : [],
                'announcements' => fn () => Schema::hasTable('announcements')
                    ? Announcement::published()->take(3)->get(['id', 'title', 'slug', 'summary', 'badge', 'link_url'])
                    : [],
            ],
            'locale' => app()->getLocale(),
        ]);
    }
}
