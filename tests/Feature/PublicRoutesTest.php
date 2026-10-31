<?php

namespace Tests\Feature;

use Tests\TestCase;

class PublicRoutesTest extends TestCase
{
    public function test_homepage_is_accessible(): void
    {
        $response = $this->get('/');
        $response->assertStatus(200);
    }

    public function test_services_index_and_detail_are_accessible(): void
    {
        $response = $this->get('/services');
        $response->assertStatus(200);

        $detailResponse = $this->get('/services/erp-systems');
        $detailResponse->assertStatus(200);
    }

    public function test_portfolio_index_and_case_study_are_accessible(): void
    {
        $response = $this->get('/portfolio');
        $response->assertStatus(200);

        $detailResponse = $this->get('/portfolio/sheba-pharmacy');
        $detailResponse->assertStatus(200);
    }

    public function test_about_blog_careers_quote_contact_are_accessible(): void
    {
        $this->get('/about')->assertStatus(200);
        $this->get('/blog')->assertStatus(200);
        $this->get('/careers')->assertStatus(200);
        $this->get('/contact')->assertStatus(200);
        $this->get('/quote')->assertStatus(200);
    }

    public function test_seo_sitemap_and_robots_and_security_txt(): void
    {
        $sitemap = $this->get('/sitemap.xml');
        $sitemap->assertStatus(200);
        $sitemap->assertHeader('Content-Type', 'application/xml');

        $robots = $this->get('/robots.txt');
        $robots->assertStatus(200);

        $security = $this->get('/.well-known/security.txt');
        $security->assertStatus(200);
    }
}
