<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ClientController extends Controller
{
    public function index(): Response
    {
        $clients = Client::orderBy('sort_order')->get();

        return Inertia::render('Admin/Clients/Index', [
            'clients' => $clients,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'industry' => ['required', 'string', 'max:255'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'logo' => ['nullable', 'file', 'mimes:png,svg,webp,jpg,jpeg', 'max:5120'],
            'logo_url' => ['nullable', 'string', 'max:500'],
        ]);

        $logoUrl = $validated['logo_url'] ?? null;

        if ($request->hasFile('logo')) {
            $logoUrl = $this->handleLogoUpload($request->file('logo'));
        }

        Client::create([
            'name' => $validated['name'],
            'industry' => $validated['industry'],
            'website_url' => $validated['website_url'] ?? null,
            'is_featured' => $request->boolean('is_featured', true),
            'logo_url' => $logoUrl,
            'sort_order' => (int) (Client::max('sort_order') ?? 0) + 1,
        ]);

        return redirect()->back()->with('success', 'Client partner added.');
    }

    public function update(Request $request, Client $client): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'industry' => ['required', 'string', 'max:255'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'is_featured' => ['nullable', 'boolean'],
            'logo' => ['nullable', 'file', 'mimes:png,svg,webp,jpg,jpeg', 'max:5120'],
            'logo_url' => ['nullable', 'string', 'max:500'],
            'remove_logo' => ['nullable', 'boolean'],
        ]);

        $logoUrl = $client->logo_url;

        if ($request->hasFile('logo')) {
            $this->deleteLocalLogo($client->logo_url);
            $logoUrl = $this->handleLogoUpload($request->file('logo'));
        } elseif ($request->boolean('remove_logo')) {
            $this->deleteLocalLogo($client->logo_url);
            $logoUrl = null;
        } elseif ($request->filled('logo_url')) {
            $logoUrl = $validated['logo_url'];
        }

        $client->update([
            'name' => $validated['name'],
            'industry' => $validated['industry'],
            'website_url' => $validated['website_url'] ?? null,
            'is_featured' => $request->boolean('is_featured', true),
            'logo_url' => $logoUrl,
        ]);

        return redirect()->back()->with('success', 'Client partner updated.');
    }

    public function destroy(Client $client): RedirectResponse
    {
        $this->deleteLocalLogo($client->logo_url);
        $client->delete();

        return redirect()->back()->with('success', 'Client deleted.');
    }

    /**
     * Store uploaded logo file in public/uploads/clients.
     */
    protected function handleLogoUpload($file): string
    {
        $uploadDir = public_path('uploads/clients');
        if (! File::exists($uploadDir)) {
            File::makeDirectory($uploadDir, 0755, true);
        }

        $extension = $file->getClientOriginalExtension();
        $randomName = Str::random(24).'.'.$extension;
        $file->move($uploadDir, $randomName);

        return '/uploads/clients/'.$randomName;
    }

    /**
     * Delete local logo file if stored within /uploads/clients/.
     */
    protected function deleteLocalLogo(?string $logoUrl): void
    {
        if (! $logoUrl) {
            return;
        }

        if (Str::startsWith($logoUrl, '/uploads/clients/')) {
            $filename = basename($logoUrl);
            $filePath = public_path('uploads/clients/'.$filename);
            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }
    }
}
