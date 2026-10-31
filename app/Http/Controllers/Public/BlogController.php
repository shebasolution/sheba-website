<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    /**
     * Display a listing of blog posts.
     */
    public function index(Request $request): Response
    {
        $category = $request->query('category');
        $query = Post::published()->with('author');

        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

        $posts = $query->paginate(9)->withQueryString();

        return Inertia::render('Public/Blog/Index', [
            'posts' => $posts,
            'currentCategory' => $category ?: 'all',
            'meta' => [
                'title' => 'Insights & Perspectives - Sheba Solutions',
                'description' => 'Articles on Agentic AI, modern ERP architecture, software design, and practical enterprise cyber security.',
            ],
        ]);
    }

    /**
     * Display the specified blog post.
     */
    public function show(string $slug): Response
    {
        $post = Post::where('slug', $slug)->where('is_published', true)->with('author')->firstOrFail();
        $relatedPosts = Post::published()
            ->where('id', '!=', $post->id)
            ->where('category', $post->category)
            ->take(3)
            ->get();

        if ($relatedPosts->isEmpty()) {
            $relatedPosts = Post::published()->where('id', '!=', $post->id)->take(3)->get();
        }

        return Inertia::render('Public/Blog/Show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
            'meta' => [
                'title' => $post->meta_title ?: "{$post->title} - Sheba Solutions",
                'description' => $post->meta_description ?: $post->excerpt,
            ],
        ]);
    }
}
