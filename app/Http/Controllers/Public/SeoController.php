<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    /**
     * Generate robots.txt file dynamically.
     */
    public function robots(): Response
    {
        $content = "User-agent: *\n";
        $content .= "Disallow: /admin/\n";
        $content .= "Disallow: /api/\n";
        $content .= "Allow: /\n\n";
        $content .= 'Sitemap: '.url('/sitemap.xml')."\n";

        return response($content, 200, [
            'Content-Type' => 'text/plain',
        ]);
    }

    /**
     * Generate security.txt response per RFC 9116.
     */
    public function securityTxt(): Response
    {
        $content = "Contact: mailto:security@shebasolution.com\n";
        $content .= "Contact: tel:+251911000000\n";
        $content .= 'Expires: '.now()->addYear()->toIso8601String()."\n";
        $content .= "Preferred-Languages: en, am\n";
        $content .= 'Canonical: '.url('/.well-known/security.txt')."\n";
        $content .= "Policy: https://shebasolution.com/privacy\n";

        return response($content, 200, [
            'Content-Type' => 'text/plain',
        ]);
    }
}
