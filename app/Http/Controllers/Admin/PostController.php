<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(): Response
    {
        $posts = Post::with('author')->latest()->paginate(15);

        return Inertia::render('Admin/Blog/Index', [
            'posts' => $posts,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['required', 'string'],
            'content' => ['required', 'string'],
            'category' => ['required', 'string'],
            'tags' => ['nullable', 'array'],
            'reading_time_minutes' => ['integer', 'min:1'],
            'is_published' => ['boolean'],
        ]);

        $slug = Str::slug($validated['title']);
        $originalSlug = $slug;
        $count = 1;
        while (Post::where('slug', $slug)->exists()) {
            $slug = "{$originalSlug}-".$count++;
        }

        Post::create(array_merge($validated, [
            'slug' => $slug,
            'author_id' => $request->user()->id,
            'published_at' => $request->boolean('is_published') ? now() : null,
        ]));

        return redirect()->back()->with('success', 'Article created successfully.');
    }

    public function update(Request $request, Post $post): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['required', 'string'],
            'content' => ['required', 'string'],
            'category' => ['required', 'string'],
            'tags' => ['nullable', 'array'],
            'reading_time_minutes' => ['integer', 'min:1'],
            'is_published' => ['boolean'],
        ]);

        $post->update(array_merge($validated, [
            'published_at' => $request->boolean('is_published') && ! $post->published_at ? now() : $post->published_at,
        ]));

        return redirect()->back()->with('success', 'Article updated successfully.');
    }

    public function destroy(Post $post): RedirectResponse
    {
        $post->delete();

        return redirect()->back()->with('success', 'Article deleted successfully.');
    }
}
