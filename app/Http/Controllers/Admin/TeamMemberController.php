<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TeamMemberController extends Controller
{
    public function index(): Response
    {
        $team = TeamMember::orderBy('sort_order')->get();

        return Inertia::render('Admin/Team/Index', [
            'team' => $team,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', 'string', 'max:255'],
            'bio' => ['required', 'string'],
            'linkedin_url' => ['nullable', 'url'],
            'twitter_url' => ['nullable', 'url'],
            'is_active' => ['boolean'],
        ]);

        TeamMember::create(array_merge($validated, [
            'sort_order' => TeamMember::max('sort_order') + 1,
        ]));

        return redirect()->back()->with('success', 'Team member added.');
    }

    public function destroy(TeamMember $teamMember): RedirectResponse
    {
        $teamMember->delete();

        return redirect()->back()->with('success', 'Team member removed.');
    }
}
