<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\LeadNote;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LeadController extends Controller
{
    /**
     * Display a listing of CRM leads and Kanban pipeline.
     */
    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $type = $request->query('type');
        $view = $request->query('view', 'table'); // table or kanban

        $query = Lead::with(['assignedUser', 'quoteRequest', 'notes.user'])->latest();

        if ($status && $status !== 'all') {
            $query->where('status', $status);
        }
        if ($type && $type !== 'all') {
            $query->where('type', $type);
        }

        $leads = $query->paginate(15)->withQueryString();
        $allLeads = Lead::with(['assignedUser', 'quoteRequest'])->latest()->take(100)->get();
        $users = User::all(['id', 'name', 'email']);

        return Inertia::render('Admin/Leads/Index', [
            'leads' => $leads,
            'allLeads' => $allLeads,
            'users' => $users,
            'filters' => [
                'status' => $status ?: 'all',
                'type' => $type ?: 'all',
                'view' => $view,
            ],
        ]);
    }

    /**
     * Update lead status (for Kanban drag-drop or table quick action).
     */
    public function updateStatus(Request $request, Lead $lead): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:new,contacted,qualified,won,lost'],
        ]);

        $lead->update(['status' => $validated['status']]);

        return redirect()->back()->with('success', "Lead #{$lead->id} updated to {$validated['status']}.");
    }

    /**
     * Add a note to a lead.
     */
    public function addNote(Request $request, Lead $lead): RedirectResponse
    {
        $validated = $request->validate([
            'note' => ['required', 'string', 'max:2000'],
        ]);

        LeadNote::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'note' => $validated['note'],
        ]);

        return redirect()->back()->with('success', 'Note added successfully.');
    }

    /**
     * Export leads as a clean CSV file.
     */
    public function exportCsv(): StreamedResponse
    {
        $fileName = 'sheba_leads_export_'.date('Y-m-d').'.csv';
        $leads = Lead::with(['assignedUser', 'quoteRequest'])->latest()->get();

        $headers = [
            'Content-type' => 'text/csv',
            'Content-Disposition' => "attachment; filename={$fileName}",
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];

        $columns = ['ID', 'Type', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Timeline', 'Status', 'Date'];

        $callback = function () use ($leads, $columns) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $columns);

            foreach ($leads as $l) {
                fputcsv($file, [
                    $l->id,
                    $l->type,
                    $l->name,
                    $l->email,
                    $l->phone,
                    $l->company,
                    $l->service_interested,
                    $l->budget_range,
                    $l->timeline,
                    $l->status,
                    $l->created_at->toDateTimeString(),
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
