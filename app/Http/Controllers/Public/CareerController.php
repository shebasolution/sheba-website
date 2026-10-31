<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class CareerController extends Controller
{
    /**
     * Display the Careers & Culture page.
     */
    public function index(): Response
    {
        $openRoles = [
            [
                'id' => 1,
                'title' => 'Senior Full-Stack Engineer (Laravel & React)',
                'department' => 'Engineering',
                'location' => 'Addis Ababa (Hybrid) / Remote',
                'type' => 'Full-time',
                'experience' => '4+ Years',
                'description' => 'Architecting resilient enterprise software, offline-first sync pipelines, and high-performance Inertia.js SPAs.',
            ],
            [
                'id' => 2,
                'title' => 'Agentic AI Systems Engineer',
                'department' => 'AI & Innovation',
                'location' => 'Addis Ababa (Hybrid) / Remote',
                'type' => 'Full-time',
                'experience' => '3+ Years',
                'description' => 'Building autonomous multi-agent systems, Tool-calling architectures, and enterprise RAG retrieval pipelines.',
            ],
            [
                'id' => 3,
                'title' => 'Cyber Security Analyst & Pentester',
                'department' => 'Security',
                'location' => 'Addis Ababa (On-Site)',
                'type' => 'Full-time',
                'experience' => '3+ Years',
                'description' => 'Performing web & mobile penetration testing, Zero-Trust network hardening, and security compliance audits.',
            ],
        ];

        return Inertia::render('Public/Careers', [
            'openRoles' => $openRoles,
            'meta' => [
                'title' => 'Careers & Culture - Sheba Solutions',
                'description' => 'Join our engineering team building high-impact enterprise software and Agentic AI solutions for East Africa and the world.',
            ],
        ]);
    }
}
