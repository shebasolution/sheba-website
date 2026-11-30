<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * Display a filterable list of portfolio projects and case studies.
     */
    public function index(Request $request): Response
    {
        $category = $request->query('category');

        $query = Project::query()->orderBy('sort_order');
        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

        $projects = $query->get();
        $categories = Project::query()
            ->select('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->values();

        return Inertia::render('Public/Portfolio/Index', [
            'projects' => $projects,
            'categories' => $categories,
            'currentCategory' => $category ?: 'all',
            'meta' => [
                'title' => 'Portfolio & Case Studies - Sheba Solutions',
                'description' => 'Explore our work across Healthcare, Education, Fitness, Salons, Enterprise ERP, and Agentic AI engineering.',
            ],
        ]);
    }

    /**
     * Display the specified case study project.
     */
    public function show(string $slug): Response
    {
        $project = Project::where('slug', $slug)->firstOrFail();
        $relatedProjects = Project::where('id', '!=', $project->id)
            ->where('category', $project->category)
            ->take(2)
            ->get();

        if ($relatedProjects->isEmpty()) {
            $relatedProjects = Project::featured()->where('id', '!=', $project->id)->take(2)->get();
        }

        return Inertia::render('Public/Portfolio/Show', [
            'project' => $project,
            'relatedProjects' => $relatedProjects,
            'meta' => [
                'title' => $project->meta_title ?: "{$project->title} - Sheba Solutions Case Study",
                'description' => $project->meta_description ?: $project->excerpt,
            ],
        ]);
    }
}
