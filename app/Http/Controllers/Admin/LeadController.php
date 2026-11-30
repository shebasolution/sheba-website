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

        $query = Lead::with(['assignedUser', 'quoteRequest', 'notes.user', 'chatSession.messages'])->latest();

        if ($status && $status !== 'all') {
            $query->where('status', $status);
        }
        if ($type && $type !== 'all') {
            $query->where('type', $type);
        }

        $leads = $query->paginate(15)->withQueryString();
        $allLeads = Lead::with(['assignedUser', 'quoteRequest', 'chatSession.messages'])->latest()->take(100)->get();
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
     * Update lead follow-up status.
     */
    public function updateFollowUp(Request $request, Lead $lead): RedirectResponse
    {
        $validated = $request->validate([
            'follow_up_status' => ['required', 'in:pending,scheduled,followed_up,closed'],
        ]);

        $lead->update(['follow_up_status' => $validated['follow_up_status']]);

        return redirect()->back()->with('success', "Lead #{$lead->id} follow-up updated to {$validated['follow_up_status']}.");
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

        $columns = ['ID', 'Type', 'Source', 'Name', 'Email', 'Phone', 'Company', 'Service/Product', 'Budget', 'Timeline', 'Status', 'Follow-up Status', 'Consent', 'Date'];

        $callback = function () use ($leads, $columns) {
            $file = fopen('php://output', 'w');
            fputcsv($file, $columns);

            foreach ($leads as $l) {
                fputcsv($file, [
                    $l->id,
                    $l->type,
                    $l->source ?? 'website',
                    $l->name,
                    $l->email,
                    $l->phone,
                    $l->company,
                    $l->service_interested,
                    $l->budget_range,
                    $l->timeline,
                    $l->status,
                    $l->follow_up_status ?? 'pending',
                    $l->consent_given ? 'Yes' : 'No',
                    $l->created_at->toDateTimeString(),
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
