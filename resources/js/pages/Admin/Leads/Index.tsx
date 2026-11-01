import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Lead, User } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Inbox,
    Download,
    Columns,
    List,
    Filter,
    MessageSquare,
    UserCheck,
    Phone,
    Mail,
    Calendar,
    DollarSign,
    CheckCircle2,
    X,
    Plus,
    Send,
} from 'lucide-react';
import { toUrl } from '@/lib/url';

interface PaginatedLeads {
    data: Lead[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

interface LeadsIndexProps {
    leads?: PaginatedLeads;
    allLeads?: Lead[];
    users?: User[];
    filters?: {
        status?: string;
        type?: string;
        view?: string;
    };
}

const pipelineStages = [
    { key: 'new', label: 'New Inquiries', color: 'border-t-blue-500' },
    { key: 'contacted', label: 'Contacted', color: 'border-t-amber-500' },
    { key: 'qualified', label: 'Qualified', color: 'border-t-purple-500' },
    { key: 'won', label: 'Won / Contracted', color: 'border-t-emerald-500' },
    { key: 'lost', label: 'Archived / Lost', color: 'border-t-slate-500' },
];

export default function Index({ leads, allLeads, users = [], filters = { status: '', type: '', view: 'table' } }: LeadsIndexProps) {
    const safeLeads = leads?.data ?? [];
    const safeAllLeads = allLeads ?? safeLeads;
    const safeUsers = users ?? [];
    const safeFilters = filters ?? { status: '', type: '', view: 'table' };

    const [viewMode, setViewMode] = useState<'table' | 'kanban'>(
        (safeFilters.view as 'table' | 'kanban') || 'table'
    );
    const [activeLead, setActiveLead] = useState<Lead | null>(null);
    const [noteText, setNoteText] = useState('');
    const [isSavingNote, setIsSavingNote] = useState(false);

    const handleFilterChange = (status: string, type: string) => {
        router.get(
            '/admin/leads',
            {
                status: status === 'all' ? undefined : status,
                type: type === 'all' ? undefined : type,
                view: viewMode,
            },
            { preserveState: true }
        );
    };

    const handleStatusUpdate = (leadId: number, newStatus: string) => {
        router.post(`/admin/leads/${leadId}/status`, { status: newStatus }, {
            preserveScroll: true,
        });
    };

    const handleAssignUser = (leadId: number, userId: string) => {
        router.post(`/admin/leads/${leadId}/assign`, { user_id: userId ? Number(userId) : null }, {
            preserveScroll: true,
        });
    };

    const handleAddNote = (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeLead || !noteText.trim()) return;

        setIsSavingNote(true);
        router.post(
            `/admin/leads/${activeLead.id}/notes`,
            { note: noteText },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setNoteText('');
                    setIsSavingNote(false);
                },
                onError: () => setIsSavingNote(false),
            }
        );
    };

    return (
        <AdminLayout
            title="CRM Leads & Quotes Pipeline"
            subtitle="Manage incoming inquiries, assign sales engineers, and track quotes to close."
            action={
                <div className="flex items-center gap-2">
                    <a href={toUrl('/admin/leads/export/csv')} download>
                        <Button variant="outline" size="sm" className="text-xs">
                            <Download className="w-4 h-4 mr-1.5" />
                            Export CSV
                        </Button>
                    </a>
                </div>
            }
        >
            <Head title="Leads & Quotes - Sheba Admin" />

            {/* Filter & View Mode Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                    <select
                        className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                        value={safeFilters.status || 'all'}
                        onChange={(e) => handleFilterChange(e.target.value, safeFilters.type || 'all')}
                    >
                        <option value="all">All Statuses</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="won">Won</option>
                        <option value="lost">Lost</option>
                    </select>

                    <select
                        className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                        value={safeFilters.type || 'all'}
                        onChange={(e) => handleFilterChange(safeFilters.status || 'all', e.target.value)}
                    >
                        <option value="all">All Inquiries</option>
                        <option value="contact">Contact Forms</option>
                        <option value="quote">Quote Estimator</option>
                        <option value="ai_chat">AI Chat Inquiries</option>
                    </select>
                </div>

                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl self-end sm:self-auto">
                    <button
                        onClick={() => setViewMode('table')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                            viewMode === 'table'
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        <List className="w-3.5 h-3.5" />
                        <span>Table</span>
                    </button>
                    <button
                        onClick={() => setViewMode('kanban')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                            viewMode === 'kanban'
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        <Columns className="w-3.5 h-3.5" />
                        <span>Kanban</span>
                    </button>
                </div>
            </div>

            {/* VIEW 1: TABLE VIEW */}
            {viewMode === 'table' && (
                <Card className="overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-100 dark:bg-slate-800/60 uppercase font-semibold text-slate-500 text-[10px] tracking-wider">
                                <tr>
                                    <th className="px-5 py-3">Inquirer / Organization</th>
                                    <th className="px-5 py-3">Type</th>
                                    <th className="px-5 py-3">Scope / Budget</th>
                                    <th className="px-5 py-3">Assigned To</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3">Received</th>
                                    <th className="px-5 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {safeLeads.length > 0 ? (
                                    safeLeads.map((lead) => (
                                        <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                            <td className="px-5 py-3.5">
                                                <div className="font-bold text-slate-900 dark:text-white">
                                                    {lead.name}
                                                </div>
                                                <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                                                    <span>{lead.email}</span>
                                                    {lead.phone && <span>· {lead.phone}</span>}
                                                </div>
                                                {lead.company && (
                                                    <div className="text-[10px] text-amber-500 font-medium">
                                                        {lead.company}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <span className="capitalize font-medium text-slate-700 dark:text-slate-300">
                                                    {lead.type.replace('_', ' ')}
                                                </span>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <div className="text-slate-800 dark:text-slate-200 font-medium">
                                                    {lead.service_interested || 'General Inquiry'}
                                                </div>
                                                {lead.budget_range && (
                                                    <div className="text-[10px] text-slate-500">
                                                        Budget: {lead.budget_range}
                                                    </div>
                                                )}
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <select
                                                    className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                                                    value={lead.assigned_to?.id || ''}
                                                    onChange={(e) => handleAssignUser(lead.id, e.target.value)}
                                                >
                                                    <option value="">Unassigned</option>
                                                    {users.map((u) => (
                                                        <option key={u.id} value={u.id}>
                                                            {u.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <select
                                                    className="px-2 py-1 text-xs rounded font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                                                    value={lead.status}
                                                    onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                                                >
                                                    <option value="new">New</option>
                                                    <option value="contacted">Contacted</option>
                                                    <option value="qualified">Qualified</option>
                                                    <option value="won">Won</option>
                                                    <option value="lost">Lost</option>
                                                </select>
                                            </td>

                                            <td className="px-5 py-3.5 text-slate-500 text-[11px]">
                                                {new Date(lead.created_at).toLocaleDateString()}
                                            </td>

                                            <td className="px-5 py-3.5 text-right">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-7 text-xs"
                                                    onClick={() => setActiveLead(lead)}
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5 mr-1" />
                                                    Notes ({lead.notes?.length || 0})
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-5 py-8 text-center text-slate-500">
                                            No leads match the selected criteria.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {(leads?.last_page ?? 0) > 1 && (
                        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                            <span className="text-slate-500">Total {leads?.total ?? 0} inquiries recorded</span>
                            <div className="flex gap-2">
                                {leads?.prev_page_url && (
                                    <Link href={leads.prev_page_url}>
                                        <Button variant="outline" size="sm">Previous</Button>
                                    </Link>
                                )}
                                {leads?.next_page_url && (
                                    <Link href={leads.next_page_url}>
                                        <Button variant="outline" size="sm">Next</Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </Card>
            )}

            {/* VIEW 2: KANBAN PIPELINE VIEW */}
            {viewMode === 'kanban' && (
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-6">
                    {pipelineStages.map((stage) => {
                        const stageLeads = safeAllLeads.filter((l) => l.status === stage.key);
                        return (
                            <div key={stage.key} className="flex flex-col min-w-[240px]">
                                <div className={`p-3 rounded-t-xl bg-slate-100 dark:bg-slate-900 border-t-4 ${stage.color} flex items-center justify-between`}>
                                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                                        {stage.label}
                                    </span>
                                    <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-[10px] font-bold flex items-center justify-center text-slate-600 dark:text-slate-400">
                                        {stageLeads.length}
                                    </span>
                                </div>

                                <div className="p-2 bg-slate-100/50 dark:bg-slate-900/40 rounded-b-xl flex-1 space-y-3 min-h-[450px]">
                                    {stageLeads.map((lead) => (
                                        <Card
                                            key={lead.id}
                                            className="p-3.5 space-y-2.5 shadow-sm hover:border-amber-500/50 transition cursor-pointer"
                                            onClick={() => setActiveLead(lead)}
                                        >
                                            <div className="flex items-center justify-between text-[10px]">
                                                <Badge variant="outline" className="capitalize text-[9px] px-1.5 py-0">
                                                    {lead.type.replace('_', ' ')}
                                                </Badge>
                                                <span className="text-slate-500">
                                                    {new Date(lead.created_at).toLocaleDateString()}
                                                </span>
                                            </div>

                                            <div>
                                                <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                                                    {lead.name}
                                                </h4>
                                                {lead.company && (
                                                    <p className="text-[11px] text-amber-500 font-medium truncate">
                                                        {lead.company}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                                                {lead.message || lead.service_interested}
                                            </div>

                                            {lead.budget_range && (
                                                <div className="text-[10px] font-mono font-semibold text-emerald-500">
                                                    {lead.budget_range}
                                                </div>
                                            )}

                                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px]">
                                                <span className="text-slate-500">
                                                    {lead.assigned_to ? lead.assigned_to.name : 'Unassigned'}
                                                </span>
                                                <select
                                                    className="text-[10px] p-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                                                    value={lead.status}
                                                    onClick={(e) => e.stopPropagation()}
                                                    onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
                                                >
                                                    <option value="new">New</option>
                                                    <option value="contacted">Contacted</option>
                                                    <option value="qualified">Qualified</option>
                                                    <option value="won">Won</option>
                                                    <option value="lost">Lost</option>
                                                </select>
                                            </div>
                                        </Card>
                                    ))}

                                    {stageLeads.length === 0 && (
                                        <div className="text-center py-10 text-xs text-slate-400">
                                            No inquiries
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* DETAIL / NOTES MODAL & SLIDEOVER */}
            {activeLead && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end">
                    <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                        Inquiry Profile #{activeLead.id}
                                    </h3>
                                    <span className="text-xs text-slate-500">
                                        Received on {new Date(activeLead.created_at).toLocaleString()}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setActiveLead(null)}
                                    className="p-1 rounded-lg text-slate-400 hover:text-slate-100"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Inquirer Info Card */}
                            <div className="space-y-3 text-xs">
                                <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-2">
                                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                                        {activeLead.name}
                                    </div>
                                    <div className="text-slate-500">{activeLead.email}</div>
                                    {activeLead.phone && (
                                        <div className="text-slate-500">Phone: {activeLead.phone}</div>
                                    )}
                                    {activeLead.company && (
                                        <div className="text-amber-500 font-semibold">
                                            Organization: {activeLead.company}
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                                    <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">
                                        Project Scope & Message
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                        {activeLead.message || 'No additional project description provided.'}
                                    </p>
                                    {activeLead.budget_range && (
                                        <div className="text-emerald-500 font-mono font-semibold pt-1">
                                            Budget: {activeLead.budget_range}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* CRM Notes Thread */}
                            <div className="space-y-3">
                                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                                    Engineering & Sales Notes
                                </h4>

                                <div className="space-y-2 max-h-48 overflow-y-auto">
                                    {activeLead.notes && activeLead.notes.length > 0 ? (
                                        activeLead.notes.map((n) => (
                                            <div
                                                key={n.id}
                                                className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs space-y-1"
                                            >
                                                <div className="flex justify-between text-[10px] text-slate-500">
                                                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                                                        {n.user ? n.user.name : 'Architect'}
                                                    </span>
                                                    <span>{new Date(n.created_at).toLocaleString()}</span>
                                                </div>
                                                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                                                    {n.note}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-xs text-slate-500 italic">
                                            No internal notes recorded yet.
                                        </div>
                                    )}
                                </div>

                                {/* Add Note Form */}
                                <form onSubmit={handleAddNote} className="space-y-2 pt-2">
                                    <Textarea
                                        rows={3}
                                        placeholder="Add internal discovery notes, meeting summary, or follow-up action..."
                                        value={noteText}
                                        onChange={(e) => setNoteText(e.target.value)}
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        className="w-full"
                                        disabled={isSavingNote || !noteText.trim()}
                                    >
                                        <Send className="w-3.5 h-3.5 mr-1.5" />
                                        Save Note to CRM
                                    </Button>
                                </form>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-between">
                            <Button variant="outline" size="sm" onClick={() => setActiveLead(null)}>
                                Close
                            </Button>
                            <a
                                href={`mailto:${activeLead.email}?subject=${encodeURIComponent(
                                    `Sheba Solutions Discovery: ${activeLead.service_interested || 'Your Project Inquiry'}`
                                )}`}
                            >
                                <Button size="sm">
                                    <Mail className="w-4 h-4 mr-1.5" />
                                    Email Client
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
