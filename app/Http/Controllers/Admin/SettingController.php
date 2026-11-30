<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    /**
     * Display system settings.
     */
    public function index(): Response
    {
        $settings = Setting::all()->pluck('value', 'key');

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings,
        ]);
    }

    /**
     * Update system settings and uploaded assets (logo, favicon).
     */
    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'site_logo' => ['nullable', 'file', 'mimes:png,svg,webp,jpg,jpeg', 'max:5120'],
            'site_favicon' => ['nullable', 'file', 'mimes:ico,png,svg,webp', 'max:2048'],
            'remove_logo' => ['nullable', 'boolean'],
            'remove_favicon' => ['nullable', 'boolean'],
        ]);

        // 1. Handle Site Logo Upload / Removal
        if ($request->hasFile('site_logo')) {
            $oldLogo = Setting::get('site_logo');
            $this->deleteLocalFile($oldLogo);
            $logoUrl = $this->handleFileUpload($request->file('site_logo'), 'site');
            Setting::set('site_logo', $logoUrl, 'branding');
        } elseif ($request->boolean('remove_logo')) {
            $oldLogo = Setting::get('site_logo');
            $this->deleteLocalFile($oldLogo);
            Setting::set('site_logo', null, 'branding');
        }

        // 2. Handle Site Favicon Upload / Removal
        if ($request->hasFile('site_favicon')) {
            $oldFavicon = Setting::get('site_favicon');
            $this->deleteLocalFile($oldFavicon);
            $faviconUrl = $this->handleFileUpload($request->file('site_favicon'), 'site');
            Setting::set('site_favicon', $faviconUrl, 'branding');
        } elseif ($request->boolean('remove_favicon')) {
            $oldFavicon = Setting::get('site_favicon');
            $this->deleteLocalFile($oldFavicon);
            Setting::set('site_favicon', null, 'branding');
        }

        // 3. Save All Other Settings
        $data = $request->except([
            '_token',
            '_method',
            'site_logo',
            'site_favicon',
            'remove_logo',
            'remove_favicon',
        ]);

        foreach ($data as $key => $val) {
            if ($val !== null) {
                if (is_bool($val)) {
                    $savedVal = $val ? '1' : '0';
                } elseif (is_array($val)) {
                    $savedVal = json_encode($val);
                } else {
                    $savedVal = (string) $val;
                }
                Setting::set($key, $savedVal);
            }
        }

        return redirect()->back()->with('success', 'System settings and branding saved successfully.');
    }

    /**
     * Store uploaded file securely in public/uploads/{folder}.
     */
    protected function handleFileUpload($file, string $folder = 'site'): string
    {
        $uploadDir = public_path('uploads/'.$folder);
        if (! File::exists($uploadDir)) {
            File::makeDirectory($uploadDir, 0755, true);
        }

        $extension = $file->getClientOriginalExtension();
        $randomName = Str::random(24).'.'.$extension;
        $file->move($uploadDir, $randomName);

        return '/uploads/'.$folder.'/'.$randomName;
    }

    /**
     * Delete existing local file if stored in /uploads/.
     */
    protected function deleteLocalFile(?string $url): void
    {
        if (! $url) {
            return;
        }

        if (Str::startsWith($url, '/uploads/')) {
            $relativePath = ltrim($url, '/');
            $fullPath = public_path($relativePath);
            if (File::exists($fullPath)) {
                File::delete($fullPath);
            }
        }
    }
}
