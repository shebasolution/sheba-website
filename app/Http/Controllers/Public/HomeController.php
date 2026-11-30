<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Client;
use App\Models\Page;
use App\Models\PageBlock;
use App\Models\Product;
use App\Models\Service;
use App\Models\Setting;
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
        $featuredProducts = Product::featured()->take(7)->get();
        $testimonials = Testimonial::featured()->take(3)->get();
        $clients = Client::featured()->get();
        $announcements = Announcement::published()->take(2)->get();

        $heroBlock = PageBlock::getSection('home', 'hero', [
            'badge' => 'Software Engineering & Digital Transformation',
            'title' => 'Intelligent software for growing businesses.',
            'subtitle' => 'We design and build custom software platforms, ERP and Odoo implementations, and practical AI solutions tailored for businesses and organizations.',
            'cta_primary' => 'Explore Our Services',
            'cta_secondary' => 'Start a Project',
            'trust_text' => 'Trusted by organizations across Healthcare, Education, Hospitality, Retail & Enterprise',
        ]);

        $introBlock = PageBlock::getSection('home', 'intro', [
            'eyebrow' => 'Who We Are',
            'title' => 'A Practical Technology Partner Built for Long-Term Impact',
            'description' => 'Sheba Solutions is a software development and digital transformation company based in Addis Ababa, Ethiopia. We work closely with enterprises, institutions, and growing businesses to replace fragmented manual workflows with dependable, custom-engineered software and proven business platforms.',
            'highlights' => 'Full source code ownership|Built for local & global realities|Dedicated post-launch support',
        ]);

        $whyShebaBlock = PageBlock::getSection('home', 'why_sheba', [
            'eyebrow' => 'Why Choose Sheba Solutions',
            'title' => 'Engineering Discipline Meets Real Business Understanding',
            'subtitle' => 'We focus on building systems that your team can rely on every day—grounded in clear requirements, clean architecture, and responsive support.',
        ]);

        $statsBlock = PageBlock::getSection('home', 'stats', []);

        $homePage = Page::where('slug', 'home')->first();
        $defaultTitle = Setting::get('seo_meta_title') ?: Setting::get('meta_title_default', 'Sheba Solutions | Software Development, ERP & Digital Transformation');
        $defaultDescription = Setting::get('seo_meta_description') ?: Setting::get('meta_description_default', 'Sheba Solutions provides custom software development, web and mobile apps, ERP and Odoo implementation, and practical AI solutions.');

        return Inertia::render('Public/Home', [
            'services' => $services,
            'featuredProducts' => $featuredProducts,
            'testimonials' => $testimonials,
            'clients' => $clients,
            'announcements' => $announcements,
            'heroBlock' => $heroBlock,
            'introBlock' => $introBlock,
            'whyShebaBlock' => $whyShebaBlock,
            'statsBlock' => $statsBlock,
            'meta' => [
                'title' => $homePage?->meta_title ?: $defaultTitle,
                'description' => $homePage?->meta_description ?: $defaultDescription,
            ],
        ]);
    }
}
