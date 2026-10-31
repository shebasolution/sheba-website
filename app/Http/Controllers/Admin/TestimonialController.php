<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialController extends Controller
{
    public function index(): Response
    {
        $testimonials = Testimonial::orderBy('sort_order')->get();

        return Inertia::render('Admin/Testimonials/Index', [
            'testimonials' => $testimonials,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'client_name' => ['required', 'string', 'max:255'],
            'client_title' => ['required', 'string', 'max:255'],
            'company_name' => ['required', 'string', 'max:255'],
            'quote' => ['required', 'string'],
            'rating' => ['integer', 'min:1', 'max:5'],
            'is_featured' => ['boolean'],
        ]);

        Testimonial::create(array_merge($validated, [
            'sort_order' => Testimonial::max('sort_order') + 1,
        ]));

        return redirect()->back()->with('success', 'Testimonial added.');
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->delete();

        return redirect()->back()->with('success', 'Testimonial deleted.');
    }
}
