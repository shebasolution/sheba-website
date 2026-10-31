<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Client;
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

        return Inertia::render('Public/About', [
            'team' => $team,
            'clients' => $clients,
            'meta' => [
                'title' => 'About Sheba Solutions - Mission, Vision & Engineering Heritage',
                'description' => 'Synthesizing African wisdom and celestial heritage with state-of-the-art enterprise software engineering and Agentic AI.',
            ],
        ]);
    }
}
