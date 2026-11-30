<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display all published Sheba Solutions software products.
     */
    public function index(Request $request): Response
    {
        $category = $request->query('category');

        $query = Product::published();
        if ($category && $category !== 'all') {
            $query->where('category', $category);
        }

        $products = $query->get();
        $categories = Product::published()->pluck('category')->unique()->values();

        return Inertia::render('Public/Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'currentCategory' => $category ?: 'all',
            'meta' => [
                'title' => 'Software Products & Platforms | Sheba Solutions',
                'description' => 'Explore Sheba Solutions business products: Sheba Card / iCard.et, Sheba Salon, Sheba School, Sheba Pharmacy, Sheba Hotel, Sheba Recruitment, and Sheba Gym.',
            ],
        ]);
    }

    /**
     * Display individual product details page.
     */
    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $relatedProducts = Product::published()
            ->where('id', '!=', $product->id)
            ->take(3)
            ->get();

        return Inertia::render('Public/Products/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
            'meta' => [
                'title' => $product->meta_title ?: "{$product->name} | Sheba Solutions Products",
                'description' => $product->meta_description ?: $product->tagline,
            ],
        ]);
    }
}

