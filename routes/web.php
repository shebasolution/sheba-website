<?php

use App\Http\Controllers\Admin\ActivityLogController;
use App\Http\Controllers\Admin\AiAssistantController as AdminAiAssistantController;
use App\Http\Controllers\Admin\AnnouncementController as AdminAnnouncementController;
use App\Http\Controllers\Admin\ClientController as AdminClientController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Admin\LeadController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\PageBlockController;
use App\Http\Controllers\Admin\PostController as AdminPostController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Admin\SecurityController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\SubscriberController;
use App\Http\Controllers\Admin\TeamMemberController as AdminTeamMemberController;
use App\Http\Controllers\Admin\TestimonialController as AdminTestimonialController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\TwoFactorAuthenticatedSessionController;
use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\CareerController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\LegalController;
use App\Http\Controllers\Public\PortfolioController;
use App\Http\Controllers\Public\ProductController;
use App\Http\Controllers\Public\QuoteWizardController;
use App\Http\Controllers\Public\SeoController;
use App\Http\Controllers\Public\ServiceController;
use App\Http\Controllers\Public\SitemapController;
use App\Http\Controllers\Public\TeamController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

require __DIR__.'/installer.php';

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
Route::get('/services/{slug}', [ServiceController::class, 'show'])->name('services.show');

Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/{slug}', [ProductController::class, 'show'])->name('products.show');

Route::get('/portfolio', [PortfolioController::class, 'index'])->name('portfolio.index');
Route::get('/portfolio/{slug}', [PortfolioController::class, 'show'])->name('portfolio.show');

Route::get('/about', [AboutController::class, 'index'])->name('about');
Route::get('/team', [TeamController::class, 'index'])->name('team');
Route::get('/teams', fn () => redirect()->route('team', [], 301));

Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

Route::get('/contact', [ContactController::class, 'index'])->name('contact');
Route::post('/contact', [ContactController::class, 'submit'])->name('contact.submit');

Route::get('/quote', [QuoteWizardController::class, 'index'])->name('quote');
Route::post('/quote', [QuoteWizardController::class, 'submit'])->name('quote.submit');

Route::get('/careers', [CareerController::class, 'index'])->name('careers');

Route::get('/privacy', [LegalController::class, 'privacy'])->name('legal.privacy');
Route::get('/terms', [LegalController::class, 'terms'])->name('legal.terms');
Route::get('/cookies', [LegalController::class, 'cookies'])->name('legal.cookies');

Route::get('/design-system', function () {
    return Inertia::render('Public/DesignSystem');
})->name('design-system');

// SEO & Security endpoints
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('robots');
Route::get('/.well-known/security.txt', [SeoController::class, 'securityTxt'])->name('security.txt');

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/
Route::middleware('guest')->group(function () {
    Route::get('/admin/login', [AuthenticatedSessionController::class, 'create'])->name('admin.login');
    Route::get('/login', fn () => redirect()->route('admin.login'))->name('login');
    Route::post('/admin/login', [AuthenticatedSessionController::class, 'store'])->name('admin.login.store');

    Route::get('/admin/two-factor-challenge', [TwoFactorAuthenticatedSessionController::class, 'create'])->name('admin.two-factor.challenge');
    Route::post('/admin/two-factor-challenge', [TwoFactorAuthenticatedSessionController::class, 'store'])->name('admin.two-factor.verify');
});

Route::post('/admin/logout', [AuthenticatedSessionController::class, 'destroy'])
    ->middleware('auth')
    ->name('admin.logout');

/*
|--------------------------------------------------------------------------
| Protected Admin Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', function () {
        return redirect()->route('admin.dashboard');
    });

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Leads & CRM
    Route::get('/leads', [LeadController::class, 'index'])->name('leads.index');
    Route::post('/leads/{lead}/status', [LeadController::class, 'updateStatus'])->name('leads.status');
    Route::post('/leads/{lead}/follow-up', [LeadController::class, 'updateFollowUp'])->name('leads.follow-up');
    Route::post('/leads/{lead}/notes', [LeadController::class, 'addNote'])->name('leads.notes');
    Route::get('/leads/export/csv', [LeadController::class, 'exportCsv'])->name('leads.export');

    // Services CMS
    Route::get('/services', [AdminServiceController::class, 'index'])->name('services.index');
    Route::post('/services', [AdminServiceController::class, 'store'])->name('services.store');
    Route::put('/services/{service}', [AdminServiceController::class, 'update'])->name('services.update');
    Route::delete('/services/{service}', [AdminServiceController::class, 'destroy'])->name('services.destroy');

    // Products CMS
    Route::get('/products', [AdminProductController::class, 'index'])->name('products.index');
    Route::post('/products', [AdminProductController::class, 'store'])->name('products.store');
    Route::match(['post', 'put'], '/products/{product}', [AdminProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [AdminProductController::class, 'destroy'])->name('products.destroy');

    // Announcements CMS
    Route::get('/announcements', [AdminAnnouncementController::class, 'index'])->name('announcements.index');
    Route::post('/announcements', [AdminAnnouncementController::class, 'store'])->name('announcements.store');
    Route::put('/announcements/{announcement}', [AdminAnnouncementController::class, 'update'])->name('announcements.update');
    Route::delete('/announcements/{announcement}', [AdminAnnouncementController::class, 'destroy'])->name('announcements.destroy');

    // Sheba AI Assistant Center
    Route::get('/ai-assistant', [AdminAiAssistantController::class, 'index'])->name('ai-assistant.index');
    Route::post('/ai-assistant/settings', [AdminAiAssistantController::class, 'updateSettings'])->name('ai-assistant.settings');
    Route::post('/ai-assistant/knowledge', [AdminAiAssistantController::class, 'storeKnowledge'])->name('ai-assistant.knowledge.store');
    Route::put('/ai-assistant/knowledge/{aiKnowledgeSource}', [AdminAiAssistantController::class, 'updateKnowledge'])->name('ai-assistant.knowledge.update');
    Route::delete('/ai-assistant/knowledge/{aiKnowledgeSource}', [AdminAiAssistantController::class, 'destroyKnowledge'])->name('ai-assistant.knowledge.destroy');
    Route::delete('/ai-assistant/sessions/{chatSession}', [AdminAiAssistantController::class, 'destroySession'])->name('ai-assistant.sessions.destroy');

    // Portfolio CMS
    Route::get('/portfolio', [AdminProjectController::class, 'index'])->name('portfolio.index');
    Route::post('/portfolio', [AdminProjectController::class, 'store'])->name('portfolio.store');
    Route::put('/portfolio/{project}', [AdminProjectController::class, 'update'])->name('portfolio.update');
    Route::delete('/portfolio/{project}', [AdminProjectController::class, 'destroy'])->name('portfolio.destroy');

    // Blog CMS
    Route::get('/blog', [AdminPostController::class, 'index'])->name('blog.index');
    Route::post('/blog', [AdminPostController::class, 'store'])->name('blog.store');
    Route::put('/blog/{post}', [AdminPostController::class, 'update'])->name('blog.update');
    Route::delete('/blog/{post}', [AdminPostController::class, 'destroy'])->name('blog.destroy');

    // Pages, Menus & Visual Section Blocks CMS
    Route::get('/pages', [PageBlockController::class, 'index'])->name('pages.index');
    Route::post('/pages', [PageBlockController::class, 'storePage'])->name('pages.store');
    Route::put('/pages/page/{page}', [PageBlockController::class, 'updatePage'])->name('pages.page.update');
    Route::delete('/pages/page/{page}', [PageBlockController::class, 'destroyPage'])->name('pages.destroy');
    Route::put('/pages/blocks/{pageBlock}', [PageBlockController::class, 'update'])->name('pages.blocks.update');

    // Navigation Menus
    Route::post('/menus/{menu}/items', [PageBlockController::class, 'storeMenuItem'])->name('menus.items.store');
    Route::put('/menus/items/{menuItem}', [PageBlockController::class, 'updateMenuItem'])->name('menus.items.update');
    Route::delete('/menus/items/{menuItem}', [PageBlockController::class, 'destroyMenuItem'])->name('menus.items.destroy');

    // Testimonials
    Route::get('/testimonials', [AdminTestimonialController::class, 'index'])->name('testimonials.index');
    Route::post('/testimonials', [AdminTestimonialController::class, 'store'])->name('testimonials.store');
    Route::delete('/testimonials/{testimonial}', [AdminTestimonialController::class, 'destroy'])->name('testimonials.destroy');

    // Clients
    Route::get('/clients', [AdminClientController::class, 'index'])->name('clients.index');
    Route::post('/clients', [AdminClientController::class, 'store'])->name('clients.store');
    Route::match(['post', 'put'], '/clients/{client}', [AdminClientController::class, 'update'])->name('clients.update');
    Route::delete('/clients/{client}', [AdminClientController::class, 'destroy'])->name('clients.destroy');

    // Team
    Route::get('/team', [AdminTeamMemberController::class, 'index'])->name('team.index');
    Route::post('/team', [AdminTeamMemberController::class, 'store'])->name('team.store');
    Route::match(['post', 'put'], '/team/{teamMember}', [AdminTeamMemberController::class, 'update'])->name('team.update');
    Route::delete('/team/{teamMember}', [AdminTeamMemberController::class, 'destroy'])->name('team.destroy');

    // FAQs
    Route::get('/faqs', [AdminFaqController::class, 'index'])->name('faqs.index');
    Route::post('/faqs', [AdminFaqController::class, 'store'])->name('faqs.store');
    Route::put('/faqs/{faq}', [AdminFaqController::class, 'update'])->name('faqs.update');
    Route::delete('/faqs/{faq}', [AdminFaqController::class, 'destroy'])->name('faqs.destroy');

    // Media Library
    Route::get('/media', [MediaController::class, 'index'])->name('media.index');
    Route::post('/media', [MediaController::class, 'store'])->name('media.store');
    Route::delete('/media/{filename}', [MediaController::class, 'destroy'])->name('media.destroy');

    // System Settings
    Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [SettingController::class, 'update'])->name('settings.update');

    // Security & 2FA
    Route::get('/security', [SecurityController::class, 'index'])->name('security.index');
    Route::post('/security/2fa/enable', [SecurityController::class, 'enable'])->name('security.2fa.enable');
    Route::post('/security/2fa/confirm', [SecurityController::class, 'confirm'])->name('security.2fa.confirm');
    Route::post('/security/2fa/disable', [SecurityController::class, 'disable'])->name('security.2fa.disable');

    // Users & Roles
    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    Route::post('/users', [UserController::class, 'store'])->name('users.store');
    Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');

    // Newsletter Subscribers
    Route::get('/subscribers', [SubscriberController::class, 'index'])->name('subscribers.index');
    Route::get('/subscribers/export/csv', [SubscriberController::class, 'exportCsv'])->name('subscribers.export');

    // Activity Log
    Route::get('/activity-log', [ActivityLogController::class, 'index'])->name('activity-log.index');
});
