<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PageBlock;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PageBlockController extends Controller
{
    public function index(): Response
    {
        $blocks = PageBlock::all();

        return Inertia::render('Admin/Pages/Index', [
            'blocks' => $blocks,
        ]);
    }

    public function update(Request $request, PageBlock $pageBlock): RedirectResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'array'],
        ]);

        $pageBlock->update(['content' => $validated['content']]);

        return redirect()->back()->with('success', 'Page block content updated successfully.');
    }
}
