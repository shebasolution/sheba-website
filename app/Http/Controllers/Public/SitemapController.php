<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Service;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    /**
     * Generate dynamic XML sitemap.
     */
    public function index(): Response
    {
        $baseUrl = url('/');

        $staticPages = [
            '',
            '/about',
            '/team',
            '/services',
            '/products',
            '/portfolio',
            '/contact',
            '/privacy',
            '/terms',
            '/cookies',
        ];

        $services = Service::active()->get(['slug', 'updated_at']);
        $products = Product::published()->get(['slug', 'updated_at']);
        $projects = Project::all(['slug', 'updated_at']);
        $posts = Post::published()->get(['slug', 'updated_at']);

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        foreach ($staticPages as $page) {
            $priority = $page === '' ? '1.0' : '0.8';
            $xml .= '<url>';
            $xml .= '<loc>'.$baseUrl.$page.'</loc>';
            $xml .= '<changefreq>weekly</changefreq>';
            $xml .= '<priority>'.$priority.'</priority>';
            $xml .= '</url>';
        }

        foreach ($services as $srv) {
            $xml .= '<url>';
            $xml .= '<loc>'.$baseUrl.'/services/'.$srv->slug.'</loc>';
            $xml .= '<lastmod>'.$srv->updated_at->toAtomString().'</lastmod>';
            $xml .= '<changefreq>monthly</changefreq>';
            $xml .= '<priority>0.9</priority>';
            $xml .= '</url>';
        }

        foreach ($products as $prod) {
            $xml .= '<url>';
            $xml .= '<loc>'.$baseUrl.'/products/'.$prod->slug.'</loc>';
            $xml .= '<lastmod>'.$prod->updated_at->toAtomString().'</lastmod>';
            $xml .= '<changefreq>monthly</changefreq>';
            $xml .= '<priority>0.9</priority>';
            $xml .= '</url>';
        }

        foreach ($projects as $proj) {
            $xml .= '<url>';
            $xml .= '<loc>'.$baseUrl.'/portfolio/'.$proj->slug.'</loc>';
            $xml .= '<lastmod>'.$proj->updated_at->toAtomString().'</lastmod>';
            $xml .= '<changefreq>monthly</changefreq>';
            $xml .= '<priority>0.8</priority>';
            $xml .= '</url>';
        }

        foreach ($posts as $post) {
            $xml .= '<url>';
            $xml .= '<loc>'.$baseUrl.'/blog/'.$post->slug.'</loc>';
            $xml .= '<lastmod>'.$post->updated_at->toAtomString().'</lastmod>';
            $xml .= '<changefreq>monthly</changefreq>';
            $xml .= '<priority>0.7</priority>';
            $xml .= '</url>';
        }

        $xml .= '</urlset>';

        return response($xml, 200, [
            'Content-Type' => 'application/xml',
        ]);
    }
}
