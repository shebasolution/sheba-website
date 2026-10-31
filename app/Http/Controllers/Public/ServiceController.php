<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    /**
     * Display a listing of all active services.
     */
    public function index(): Response
    {
        $services = Service::active()->get();

        return Inertia::render('Public/Services/Index', [
            'services' => $services,
            'meta' => [
                'title' => 'Software & AI Services - Sheba Solutions',
                'description' => 'Explore our full suite of enterprise software, ERP systems, Agentic AI, Cyber Security, and Data Analytics engineering services.',
            ],
        ]);
    }

    /**
     * Display the specified dynamic service.
     */
    public function show(string $slug): Response
    {
        $service = Service::where('slug', $slug)->where('is_active', true)->firstOrFail();
        $otherServices = Service::active()->where('id', '!=', $service->id)->take(3)->get();
        $relatedProjects = Project::where('category', 'like', "%{$service->illustration_type}%")
            ->orWhere('tech_stack', 'like', "%{$service->name}%")
            ->take(2)
            ->get();

        if ($relatedProjects->isEmpty()) {
            $relatedProjects = Project::featured()->take(2)->get();
        }

        return Inertia::render('Public/Services/Show', [
            'service' => $service,
            'otherServices' => $otherServices,
            'relatedProjects' => $relatedProjects,
            'meta' => [
                'title' => $service->meta_title ?: "{$service->name} - Sheba Solutions",
                'description' => $service->meta_description ?: $service->tagline,
            ],
        ]);
    }
}
