<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\PageBlock;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class TeamController extends Controller
{
    /**
     * Display the public Teams page managed via Admin Team CMS.
     */
    public function index(): Response
    {
        $team = TeamMember::active()->get();
        $teamPage = Page::where('slug', 'team')->first();
        $heroBlock = PageBlock::getSection('team', 'hero', [
            'badge' => 'Our Leadership & Engineering Team',
            'title' => 'Meet the People Behind Sheba Solutions',
            'subtitle' => 'Software architects, product engineers, AI specialists, and delivery leads committed to building dependable technology for growing organizations.',
        ]);

        return Inertia::render('Public/Team', [
            'team' => $team,
            'heroBlock' => $heroBlock,
            'meta' => [
                'title' => $teamPage?->meta_title ?: 'Our Team | Sheba Solutions',
                'description' => $teamPage?->meta_description ?: 'Meet the engineering leadership, software architects, and specialists powering Sheba Solutions.',
            ],
        ]);
    }
}
