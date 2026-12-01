<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class TeamMemberController extends Controller
{
    public function index(): Response
    {
        $team = TeamMember::orderBy('sort_order')->orderBy('id')->get();

        return Inertia::render('Admin/Team/Index', [
            'team' => $team,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', 'string', 'max:255'],
            'bio' => ['required', 'string', 'max:2000'],
            'photo' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp', 'max:5120'],
            'photo_url' => ['nullable', 'string', 'max:500'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'twitter_url' => ['nullable', 'url', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $photoUrl = $validated['photo_url'] ?? null;

        if ($request->hasFile('photo')) {
            $photoUrl = $this->handlePhotoUpload($request->file('photo'));
        }

        TeamMember::create([
            'name' => $validated['name'],
            'role' => $validated['role'],
            'bio' => $validated['bio'],
            'photo_url' => $photoUrl,
            'linkedin_url' => $validated['linkedin_url'] ?? null,
            'twitter_url' => $validated['twitter_url'] ?? null,
            'is_active' => $request->boolean('is_active', true),
            'sort_order' => $validated['sort_order'] ?? ((int) (TeamMember::max('sort_order') ?? 0) + 1),
        ]);

        return redirect()->back()->with('success', 'Team member added.');
    }

    public function update(Request $request, TeamMember $teamMember): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', 'string', 'max:255'],
            'bio' => ['required', 'string', 'max:2000'],
            'photo' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp', 'max:5120'],
            'photo_url' => ['nullable', 'string', 'max:500'],
            'remove_photo' => ['nullable', 'boolean'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'twitter_url' => ['nullable', 'url', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $photoUrl = $teamMember->photo_url;

        if ($request->hasFile('photo')) {
            $this->deleteLocalPhoto($teamMember->photo_url);
            $photoUrl = $this->handlePhotoUpload($request->file('photo'));
        } elseif ($request->boolean('remove_photo')) {
            $this->deleteLocalPhoto($teamMember->photo_url);
            $photoUrl = null;
        } elseif ($request->filled('photo_url')) {
            $photoUrl = $validated['photo_url'];
        }

        $teamMember->update([
            'name' => $validated['name'],
            'role' => $validated['role'],
            'bio' => $validated['bio'],
            'photo_url' => $photoUrl,
            'linkedin_url' => $validated['linkedin_url'] ?? null,
            'twitter_url' => $validated['twitter_url'] ?? null,
            'sort_order' => $validated['sort_order'] ?? $teamMember->sort_order,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()->back()->with('success', 'Team member updated.');
    }

    public function destroy(TeamMember $teamMember): RedirectResponse
    {
        $this->deleteLocalPhoto($teamMember->photo_url);
        $teamMember->delete();

        return redirect()->back()->with('success', 'Team member removed.');
    }

    /**
     * Store uploaded team member photo in public/uploads/team.
     */
    protected function handlePhotoUpload($file): string
    {
        $uploadDir = public_path('uploads/team');
        if (! File::exists($uploadDir)) {
            File::makeDirectory($uploadDir, 0755, true);
        }

        $extension = $file->getClientOriginalExtension();
        $randomName = Str::random(24).'.'.$extension;
        $file->move($uploadDir, $randomName);

        return '/uploads/team/'.$randomName;
    }

    /**
     * Delete local team photo file if stored within /uploads/team/.
     */
    protected function deleteLocalPhoto(?string $photoUrl): void
    {
        if (! $photoUrl) {
            return;
        }

        if (Str::startsWith($photoUrl, '/uploads/team/')) {
            $filename = basename($photoUrl);
            $filePath = public_path('uploads/team/'.$filename);
            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }
    }
}
