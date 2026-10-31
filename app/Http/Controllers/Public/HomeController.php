<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\PageBlock;
use App\Models\Post;
use App\Models\Project;
use App\Models\Service;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Display the Sheba Solutions homepage.
     */
    public function index(): Response
    {
        $services = Service::active()->take(6)->get();
        $featuredProjects = Project::featured()->take(6)->get();
        $testimonials = Testimonial::featured()->take(4)->get();
        $clients = Client::featured()->get();
        $latestPosts = Post::published()->take(3)->get();
        $heroBlock = PageBlock::getSection('home', 'hero', [
            'badge' => 'Intelligent Systems & Agentic AI',
            'title' => 'Intelligent software for growing businesses.',
            'subtitle' => 'We engineer bespoke software platforms, enterprise ERPs, and autonomous Agentic AI workflows tailored for high-growth enterprises in East Africa and globally.',
        ]);
        $statsBlock = PageBlock::getSection('home', 'stats', [
            ['value' => '45+', 'label' => 'Enterprise Deployments'],
            ['value' => '99.98%', 'label' => 'System Uptime Across Fleets'],
            ['value' => '$14M+', 'label' => 'Transactions Processed Annually'],
            ['value' => '100%', 'label' => 'Code Ownership Guarantee'],
        ]);

        return Inertia::render('Public/Home', [
            'services' => $services,
            'featuredProjects' => $featuredProjects,
            'testimonials' => $testimonials,
            'clients' => $clients,
            'latestPosts' => $latestPosts,
            'heroBlock' => $heroBlock,
            'statsBlock' => $statsBlock,
            'meta' => [
                'title' => 'Sheba Solutions | Intelligent Software, ERP & Agentic AI',
                'description' => 'Sheba Solutions builds enterprise software, custom ERPs, Agentic AI systems, and cyber security architectures for growing businesses in Africa and globally.',
            ],
        ]);
    }
}
