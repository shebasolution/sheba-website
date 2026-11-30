<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        $products = Product::orderBy('sort_order')->get();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'category' => ['required', 'string', 'max:100'],
            'external_url' => ['nullable', 'url', 'max:255'],
            'highlights' => ['nullable', 'array'],
            'features' => ['nullable', 'array'],
            'is_featured' => ['nullable', 'boolean'],
            'is_published' => ['nullable', 'boolean'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'image' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,svg', 'max:5120'],
        ]);

        $slug = Str::slug($validated['name']);
        $original = $slug;
        $i = 1;
        while (Product::where('slug', $slug)->exists()) {
            $slug = "{$original}-".$i++;
        }

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $imageUrl = $this->uploadImage($request->file('image'));
        }

        Product::create([
            'slug' => $slug,
            'name' => $validated['name'],
            'tagline' => $validated['tagline'],
            'description' => $validated['description'],
            'category' => $validated['category'],
            'external_url' => $validated['external_url'] ?? null,
            'highlights' => $validated['highlights'] ?? [],
            'features' => $validated['features'] ?? [],
            'image_url' => $imageUrl,
            'is_featured' => $request->boolean('is_featured', true),
            'is_published' => $request->boolean('is_published', true),
            'sort_order' => (Product::max('sort_order') ?? 0) + 1,
            'meta_title' => $validated['meta_title'] ?? null,
            'meta_description' => $validated['meta_description'] ?? null,
        ]);

        return redirect()->back()->with('success', 'Product created successfully.');
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'category' => ['required', 'string', 'max:100'],
            'external_url' => ['nullable', 'url', 'max:255'],
            'highlights' => ['nullable', 'array'],
            'features' => ['nullable', 'array'],
            'is_featured' => ['nullable', 'boolean'],
            'is_published' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'image' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,svg', 'max:5120'],
            'remove_image' => ['nullable', 'boolean'],
        ]);

        $imageUrl = $product->image_url;
        if ($request->hasFile('image')) {
            $this->deleteLocalImage($imageUrl);
            $imageUrl = $this->uploadImage($request->file('image'));
        } elseif ($request->boolean('remove_image')) {
            $this->deleteLocalImage($imageUrl);
            $imageUrl = null;
        }

        $product->update([
            'name' => $validated['name'],
            'tagline' => $validated['tagline'],
            'description' => $validated['description'],
            'category' => $validated['category'],
            'external_url' => $validated['external_url'] ?? null,
            'highlights' => $validated['highlights'] ?? $product->highlights,
            'features' => $validated['features'] ?? $product->features,
            'image_url' => $imageUrl,
            'is_featured' => $request->boolean('is_featured', $product->is_featured),
            'is_published' => $request->boolean('is_published', $product->is_published),
            'sort_order' => $validated['sort_order'] ?? $product->sort_order,
            'meta_title' => $validated['meta_title'] ?? null,
            'meta_description' => $validated['meta_description'] ?? null,
        ]);

        return redirect()->back()->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->deleteLocalImage($product->image_url);
        $product->delete();

        return redirect()->back()->with('success', 'Product deleted successfully.');
    }

    protected function uploadImage($file): string
    {
        $dir = public_path('uploads/products');
        if (! File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }

        $name = Str::random(24).'.'.$file->getClientOriginalExtension();
        $file->move($dir, $name);

        return '/uploads/products/'.$name;
    }

    protected function deleteLocalImage(?string $url): void
    {
        if (! $url || ! Str::startsWith($url, '/uploads/')) {
            return;
        }
        $path = public_path(ltrim($url, '/'));
        if (File::exists($path)) {
            File::delete($path);
        }
    }
}

