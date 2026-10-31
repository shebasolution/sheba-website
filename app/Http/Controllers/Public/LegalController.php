<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class LegalController extends Controller
{
    public function privacy(): Response
    {
        return Inertia::render('Public/Legal/Privacy', [
            'meta' => [
                'title' => 'Privacy Policy - Sheba Solutions',
                'description' => 'Privacy Policy and data protection standards at Sheba Solutions.',
            ],
        ]);
    }

    public function terms(): Response
    {
        return Inertia::render('Public/Legal/Terms', [
            'meta' => [
                'title' => 'Terms of Service - Sheba Solutions',
                'description' => 'Terms of Service and commercial software licensing standards.',
            ],
        ]);
    }

    public function cookies(): Response
    {
        return Inertia::render('Public/Legal/Cookies', [
            'meta' => [
                'title' => 'Cookie & Consent Policy - Sheba Solutions',
                'description' => 'Cookie usage and consent management.',
            ],
        ]);
    }
}
