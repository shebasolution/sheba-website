<?php

namespace App\Http\Middleware;

use App\Models\Setting;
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
                'name' => fn () => Schema::hasTable('settings')
                    ? Setting::get('company_name', 'Sheba Solutions')
                    : 'Sheba Solutions',
                'logo' => fn () => Schema::hasTable('settings')
                    ? Setting::get('site_logo', null)
                    : null,
                'favicon' => fn () => Schema::hasTable('settings')
                    ? Setting::get('site_favicon', null)
                    : null,
                'taglines' => [
                    'Intelligent software for growing businesses.',
                    'We build the systems that run your business.',
                    'From ideas to intelligent systems.',
                ],
                'currentTagline' => 'Intelligent software for growing businesses.',
                'phone' => env('COMPANY_PHONE', '+251911000000'),
                'email' => env('CONTACT_EMAIL', 'contact@shebasolution.com'),
                'whatsapp' => env('WHATSAPP_NUMBER', '+251911000000'),
                'domain' => 'shebasolution.com',
                'brand_color' => fn () => Schema::hasTable('settings')
                    ? Setting::get('primary_brand_color', '#107f77')
                    : '#107f77',
                'brand_text_color' => fn () => Schema::hasTable('settings')
                    ? Setting::get('primary_button_text_color', '#ffffff')
                    : '#ffffff',
                'default_theme' => fn () => Schema::hasTable('settings')
                    ? Setting::get('default_theme', 'system')
                    : 'system',
            ],
            'locale' => app()->getLocale(),
        ]);
    }
}
