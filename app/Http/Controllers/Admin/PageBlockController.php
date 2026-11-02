<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\MenuItem;
use App\Models\Page;
use App\Models\PageBlock;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PageBlockController extends Controller
{
    /**
     * Display the unified Pages, Menus, and Content Blocks management center.
     */
    public function index(): Response
    {
        $blocks = PageBlock::all();
        $pages = Page::orderBy('sort_order', 'asc')->get();
        $menus = Menu::with(['items' => fn ($q) => $q->orderBy('sort_order', 'asc')])->get();

        return Inertia::render('Admin/Pages/Index', [
            'blocks' => $blocks,
            'pages' => $pages,
            'menus' => $menus,
        ]);
    }

    /**
     * Store a newly created website page.
     */
    public function storePage(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:pages,slug'],
            'subtitle' => ['nullable', 'string', 'max:500'],
            'content' => ['nullable', 'string'],
            'layout' => ['nullable', 'string', 'max:50'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $validated['slug'] = $validated['slug'] ?: Str::slug($validated['title']);
        $validated['layout'] = $validated['layout'] ?: 'default';
        $validated['is_published'] = $request->boolean('is_published', true);
        $validated['is_system'] = false;
        $validated['sort_order'] = $validated['sort_order'] ?? (Page::max('sort_order') + 1);

        Page::create($validated);

        return redirect()->back()->with('success', 'Page created successfully.');
    }

    /**
     * Update an existing website page.
     */
    public function updatePage(Request $request, Page $page): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:pages,slug,'.$page->id],
            'subtitle' => ['nullable', 'string', 'max:500'],
            'content' => ['nullable', 'string'],
            'layout' => ['nullable', 'string', 'max:50'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
        ]);

        $validated['is_published'] = $request->boolean('is_published', true);
        $page->update($validated);

        return redirect()->back()->with('success', 'Page details updated successfully.');
    }

    /**
     * Delete a non-system page.
     */
    public function destroyPage(Page $page): RedirectResponse
    {
        if ($page->is_system) {
            return redirect()->back()->with('error', 'Core system pages cannot be removed.');
        }

        $page->delete();

        return redirect()->back()->with('success', 'Page deleted successfully.');
    }

    /**
     * Store a new navigation menu item.
     */
    public function storeMenuItem(Request $request, Menu $menu): RedirectResponse
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'max:100'],
            'url' => ['required', 'string', 'max:255'],
            'target' => ['nullable', 'string', 'in:_self,_blank'],
            'badge' => ['nullable', 'string', 'max:50'],
            'icon' => ['nullable', 'string', 'max:50'],
            'sort_order' => ['nullable', 'integer'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $validated['menu_id'] = $menu->id;
        $validated['target'] = $validated['target'] ?: '_self';
        $validated['is_active'] = $request->boolean('is_active', true);
        $validated['sort_order'] = $validated['sort_order'] ?? ($menu->items()->max('sort_order') + 1);

        MenuItem::create($validated);

        return redirect()->back()->with('success', 'Menu navigation link added.');
    }

    /**
     * Update an existing navigation menu item.
     */
    public function updateMenuItem(Request $request, MenuItem $menuItem): RedirectResponse
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'max:100'],
            'url' => ['required', 'string', 'max:255'],
            'target' => ['nullable', 'string', 'in:_self,_blank'],
            'badge' => ['nullable', 'string', 'max:50'],
            'icon' => ['nullable', 'string', 'max:50'],
            'sort_order' => ['nullable', 'integer'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        $validated['is_active'] = $request->boolean('is_active', true);
        $menuItem->update($validated);

        return redirect()->back()->with('success', 'Navigation link updated.');
    }

    /**
     * Remove a navigation menu item.
     */
    public function destroyMenuItem(MenuItem $menuItem): RedirectResponse
    {
        $menuItem->delete();

        return redirect()->back()->with('success', 'Navigation link removed.');
    }

    /**
     * Update visual page block content (Hero, Stats, etc).
     */
    public function update(Request $request, PageBlock $pageBlock): RedirectResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'array'],
        ]);

        $pageBlock->update(['content' => $validated['content']]);

        return redirect()->back()->with('success', 'Page section block updated successfully.');
    }
}
