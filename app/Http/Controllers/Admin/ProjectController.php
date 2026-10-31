<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        $projects = Project::orderBy('sort_order')->get();

        return Inertia::render('Admin/Portfolio/Index', [
            'projects' => $projects,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'client_name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string'],
            'excerpt' => ['required', 'string'],
            'challenge' => ['required', 'string'],
            'solution' => ['required', 'string'],
            'tech_stack' => ['nullable', 'array'],
            'results' => ['nullable', 'array'],
            'live_url' => ['nullable', 'url'],
            'is_featured' => ['boolean'],
        ]);

        $slug = Str::slug($validated['title']);
        $originalSlug = $slug;
        $count = 1;
        while (Project::where('slug', $slug)->exists()) {
            $slug = "{$originalSlug}-".$count++;
        }

        Project::create(array_merge($validated, [
            'slug' => $slug,
            'sort_order' => Project::max('sort_order') + 1,
        ]));

        return redirect()->back()->with('success', 'Project created successfully.');
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'client_name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string'],
            'excerpt' => ['required', 'string'],
            'challenge' => ['required', 'string'],
            'solution' => ['required', 'string'],
            'tech_stack' => ['nullable', 'array'],
            'results' => ['nullable', 'array'],
            'live_url' => ['nullable', 'url'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer'],
        ]);

        $project->update($validated);

        return redirect()->back()->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();

        return redirect()->back()->with('success', 'Project deleted successfully.');
    }
}
