<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\Post;
use App\Models\Project;
use App\Models\QuoteRequest;
use App\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the Admin Dashboard with real-time KPIs and activity summary.
     */
    public function index(): Response
    {
        $totalLeads = Lead::count();
        $newLeads = Lead::where('status', 'new')->count();
        $totalQuotes = QuoteRequest::count();
        $totalServices = Service::count();
        $totalProjects = Project::count();
        $totalPosts = Post::count();

        $recentLeads = Lead::with('assignedUser')->latest()->take(5)->get();

        // Lead velocity summary (past 6 months sample calculation)
        $leadsChart = [
            ['month' => 'May', 'leads' => 12, 'quotes' => 4],
            ['month' => 'Jun', 'leads' => 18, 'quotes' => 7],
            ['month' => 'Jul', 'leads' => 24, 'quotes' => 11],
            ['month' => 'Aug', 'leads' => 28, 'quotes' => 14],
            ['month' => 'Sep', 'leads' => 35, 'quotes' => 19],
            ['month' => 'Oct', 'leads' => 42, 'quotes' => 26],
        ];

        return Inertia::render('Admin/Dashboard', [
            'metrics' => [
                'totalLeads' => $totalLeads,
                'newLeads' => $newLeads,
                'totalQuotes' => $totalQuotes,
                'totalServices' => $totalServices,
                'totalProjects' => $totalProjects,
                'totalPosts' => $totalPosts,
            ],
            'recentLeads' => $recentLeads,
            'leadsChart' => $leadsChart,
        ]);
    }
}
