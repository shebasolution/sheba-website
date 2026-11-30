<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AnnouncementController extends Controller
{
    public function index(): Response
    {
        $announcements = Announcement::orderBy('sort_order')->latest()->get();

        return Inertia::render('Admin/Announcements/Index', [
            'announcements' => $announcements,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'summary' => ['required', 'string', 'max:1000'],
            'content' => ['nullable', 'string'],
            'badge' => ['nullable', 'string', 'max:60'],
            'link_url' => ['nullable', 'string', 'max:255'],
            'is_published' => ['nullable', 'boolean'],
            'expires_at' => ['nullable', 'date'],
        ]);

        $slug = Str::slug($validated['title']);
        $original = $slug;
        $i = 1;
        while (Announcement::where('slug', $slug)->exists()) {
            $slug = "{$original}-".$i++;
        }

        $isPublished = $request->boolean('is_published', true);

        Announcement::create([
            'title' => $validated['title'],
            'slug' => $slug,
            'summary' => $validated['summary'],
            'content' => $validated['content'] ?? null,
            'badge' => $validated['badge'] ?? null,
            'link_url' => $validated['link_url'] ?? null,
            'is_published' => $isPublished,
            'published_at' => $isPublished ? now() : null,
            'expires_at' => $validated['expires_at'] ?? null,
            'sort_order' => (Announcement::max('sort_order') ?? 0) + 1,
        ]);

        return redirect()->back()->with('success', 'Announcement created successfully.');
    }

    public function update(Request $request, Announcement $announcement): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'summary' => ['required', 'string', 'max:1000'],
            'content' => ['nullable', 'string'],
            'badge' => ['nullable', 'string', 'max:60'],
            'link_url' => ['nullable', 'string', 'max:255'],
            'is_published' => ['nullable', 'boolean'],
            'expires_at' => ['nullable', 'date'],
        ]);

        $isPublished = $request->boolean('is_published', $announcement->is_published);

        $announcement->update([
            'title' => $validated['title'],
            'summary' => $validated['summary'],
            'content' => $validated['content'] ?? null,
            'badge' => $validated['badge'] ?? null,
            'link_url' => $validated['link_url'] ?? null,
            'is_published' => $isPublished,
            'published_at' => $isPublished ? ($announcement->published_at ?? now()) : null,
            'expires_at' => $validated['expires_at'] ?? null,
        ]);

        return redirect()->back()->with('success', 'Announcement updated successfully.');
    }

    public function destroy(Announcement $announcement): RedirectResponse
    {
        $announcement->delete();

        return redirect()->back()->with('success', 'Announcement removed.');
    }
}

