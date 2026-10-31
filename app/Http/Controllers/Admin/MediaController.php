<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MediaController extends Controller
{
    /**
     * Display media library items.
     */
    public function index(): Response
    {
        $uploadPath = public_path('uploads');
        if (! File::exists($uploadPath)) {
            File::makeDirectory($uploadPath, 0755, true);
        }

        $files = File::files($uploadPath);
        $media = [];

        foreach ($files as $file) {
            $media[] = [
                'name' => $file->getFilename(),
                'url' => asset('uploads/'.$file->getFilename()),
                'size' => round($file->getSize() / 1024, 1).' KB',
                'created_at' => date('Y-m-d H:i', $file->getMTime()),
            ];
        }

        return Inertia::render('Admin/Media/Index', [
            'media' => $media,
        ]);
    }

    /**
     * Secure file upload with strict MIME, randomized name, and size limit.
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'file' => [
                'required',
                'file',
                'mimes:jpg,jpeg,png,webp,svg,pdf',
                'max:10240', // 10MB limit
            ],
            'alt_text' => ['nullable', 'string', 'max:255'],
        ]);

        $file = $request->file('file');
        $extension = $file->getClientOriginalExtension();
        $randomName = Str::random(24).'.'.$extension;

        $destinationPath = public_path('uploads');
        if (! File::exists($destinationPath)) {
            File::makeDirectory($destinationPath, 0755, true);
        }

        $file->move($destinationPath, $randomName);

        return redirect()->back()->with('success', 'File uploaded securely.');
    }

    /**
     * Delete a media item.
     */
    public function destroy(string $filename): RedirectResponse
    {
        // Sanitize filename to prevent directory traversal
        $filename = basename($filename);
        $filePath = public_path('uploads/'.$filename);

        if (File::exists($filePath)) {
            File::delete($filePath);

            return redirect()->back()->with('success', 'File deleted.');
        }

        return redirect()->back()->with('error', 'File not found.');
    }
}
