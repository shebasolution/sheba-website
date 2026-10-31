<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SubscriberController extends Controller
{
    public function index(): Response
    {
        $subscribers = NewsletterSubscriber::latest()->paginate(20);

        return Inertia::render('Admin/Subscribers/Index', [
            'subscribers' => $subscribers,
        ]);
    }

    public function exportCsv(): StreamedResponse
    {
        $fileName = 'sheba_subscribers_'.date('Y-m-d').'.csv';
        $subscribers = NewsletterSubscriber::all();

        $headers = [
            'Content-type' => 'text/csv',
            'Content-Disposition' => "attachment; filename={$fileName}",
        ];

        $callback = function () use ($subscribers) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'Email', 'Verified', 'Subscribed At']);

            foreach ($subscribers as $s) {
                fputcsv($file, [$s->id, $s->email, $s->is_verified ? 'Yes' : 'No', $s->created_at->toDateTimeString()]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
