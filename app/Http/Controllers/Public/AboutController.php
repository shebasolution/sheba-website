<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Page;
use App\Models\PageBlock;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    /**
     * Display the About Us page.
     */
    public function index(): Response
    {
        $team = TeamMember::active()->get();
        $clients = Client::featured()->get();
        $overviewBlock = PageBlock::getSection('about', 'overview', [
            'badge' => 'About Sheba Solutions',
            'title' => 'Engineering Software That Runs Essential Operations',
            'subtitle' => 'We combine modern software engineering with a deep understanding of how growing businesses operate across East Africa and international markets.',
            'creed' => 'Great software simplifies complex operations, stays dependable under real-world conditions, and gives organizations full control over their digital future.',
        ]);
        $introBlock = PageBlock::getSection('home', 'intro', []);
        $aboutPage = Page::where('slug', 'about')->first();

        return Inertia::render('Public/About', [
            'team' => $team,
            'clients' => $clients,
            'overviewBlock' => $overviewBlock,
            'introBlock' => $introBlock,
            'meta' => [
                'title' => $aboutPage?->meta_title ?: 'About Us | Sheba Solutions',
                'description' => $aboutPage?->meta_description ?: 'Learn about Sheba Solutions—a software development and digital transformation company serving businesses and organizations.',
            ],
        ]);
    }
}
