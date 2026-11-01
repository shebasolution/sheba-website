import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Lead } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Inbox,
    Calculator,
    Layers,
    FolderKanban,
    FileText,
    TrendingUp,
    Users,
    ArrowUpRight,
    ArrowRight,
    Clock,
    CheckCircle2,
    Sparkles,
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

interface DashboardMetrics {
    totalLeads: number;
    newLeads: number;
    totalQuotes: number;
    totalServices: number;
    totalProjects: number;
    totalPosts: number;
}

interface DashboardProps {
    metrics?: DashboardMetrics;
    recentLeads?: Lead[];
    leadsChart?: Array<{ month: string; leads: number; quotes: number }>;
}

export default function Dashboard({ metrics, recentLeads = [], leadsChart = [] }: DashboardProps) {
    const safeMetrics = metrics ?? {
        totalLeads: 0,
        newLeads: 0,
        totalQuotes: 0,
        totalServices: 0,
        totalProjects: 0,
        totalPosts: 0,
    };

    const statusBadges: Record<string, { label: string; variant: 'default' | 'outline' | 'secondary' }> = {
        new: { label: 'New', variant: 'default' },
        contacted: { label: 'Contacted', variant: 'secondary' },
        qualified: { label: 'Qualified', variant: 'outline' },
        won: { label: 'Won', variant: 'default' },
        lost: { label: 'Lost', variant: 'secondary' },
    };

    return (
        <AdminLayout
            title="Mission-Control Dashboard"
            subtitle="Real-time commercial KPIs, pipeline velocity, and active inquiries."
            action={
                <div className="flex gap-2">
                    <Link href="/admin/leads?status=new">
                        <Button size="sm">
                            <Inbox className="w-4 h-4 mr-1.5" />
                            View New Leads ({safeMetrics.newLeads})
                        </Button>
                    </Link>
                </div>
            }
        >
            <Head title="Dashboard - Sheba Admin" />

            {/* Top Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Card className="p-5 space-y-2 hover:border-amber-500/40 transition">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Total Pipeline Leads</span>
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                            <Inbox className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalLeads}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-medium">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+{safeMetrics.newLeads} new awaiting review</span>
                    </div>
                </Card>

                <Card className="p-5 space-y-2 hover:border-amber-500/40 transition">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Instant Quotes Generated</span>
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
                            <Calculator className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalQuotes}
                    </div>
                    <div className="text-[11px] text-slate-500">
                        Calculated via Quote Wizard
                    </div>
                </Card>

                <Card className="p-5 space-y-2 hover:border-amber-500/40 transition">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Active Services</span>
                        <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center">
                            <Layers className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalServices}
                    </div>
                    <div className="text-[11px] text-slate-500">
                        Public Enterprise Capabilities
                    </div>
                </Card>

                <Card className="p-5 space-y-2 hover:border-amber-500/40 transition">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Case Studies & Articles</span>
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                            <FolderKanban className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalProjects + safeMetrics.totalPosts}
                    </div>
                    <div className="text-[11px] text-slate-500">
                        {safeMetrics.totalProjects} Projects · {safeMetrics.totalPosts} Posts
                    </div>
                </Card>
            </div>

            {/* Velocity Chart & System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                {/* Monthly Volume Area Chart */}
                <div className="lg:col-span-8">
                    <Card className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                    Inquiry & Quote Velocity
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Monthly transactional demand across web forms and AI assistant
                                </p>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                                <span className="flex items-center gap-1.5 text-amber-500">
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                    Leads
                                </span>
                                <span className="flex items-center gap-1.5 text-cyan-400">
                                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                                    Quotes
                                </span>
                            </div>
                        </div>

                        <div className="h-[260px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={leadsChart}>
                                    <defs>
                                        <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                                        </linearGradient>
                                        <linearGradient id="quoteGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                                    <YAxis stroke="#64748b" fontSize={11} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#0f172a',
                                            borderColor: '#334155',
                                            borderRadius: '8px',
                                            fontSize: '12px',
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="leads"
                                        stroke="#f59e0b"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#leadGrad)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="quotes"
                                        stroke="#06b6d4"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#quoteGrad)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>

                {/* System Architecture Health */}
                <div className="lg:col-span-4">
                    <Card className="p-6 space-y-4">
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                            Fleet Environment
                        </h3>
                        <div className="space-y-3 text-xs">
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-500">Framework</span>
                                <span className="font-mono font-bold text-amber-500">Laravel 12.70</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-500">Frontend Engine</span>
                                <span className="font-mono font-bold text-cyan-400">Inertia v2 + React 19</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-500">CSS Styling</span>
                                <span className="font-mono font-bold text-purple-400">Tailwind v4 Engine</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-500">Deployment Type</span>
                                <span className="font-bold text-emerald-400">Zero Node Process (Static Build)</span>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Link href="/admin/security" className="w-full block">
                                <Button variant="outline" size="sm" className="w-full text-xs">
                                    Manage 2FA & Active Sessions
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Recent Leads Feed */}
            <Card className="overflow-hidden">
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                            Recent CRM Inquiries
                        </h3>
                        <p className="text-xs text-slate-500">
                            Incoming leads from contact forms, quote estimator, and AI assistant
                        </p>
                    </div>
                    <Link href="/admin/leads">
                        <Button variant="outline" size="sm" className="text-xs">
                            <span>Open Full CRM</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800/60 uppercase font-semibold text-slate-500 text-[10px] tracking-wider">
                            <tr>
                                <th className="px-5 py-3">Inquirer / Company</th>
                                <th className="px-5 py-3">Type</th>
                                <th className="px-5 py-3">Service Interest</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3">Received</th>
                                <th className="px-5 py-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {recentLeads.length > 0 ? (
                                recentLeads.map((lead: Lead) => (
                                    <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900 dark:text-white">
                                                {lead.name}
                                            </div>
                                            <div className="text-slate-500 text-[11px]">
                                                {lead.email} {lead.company ? `· ${lead.company}` : ''}
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span className="capitalize font-medium text-slate-700 dark:text-slate-300">
                                                {lead.type.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                                            {lead.service_interested || 'General Inquiry'}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <Badge
                                                variant={statusBadges[lead.status]?.variant || 'default'}
                                                className="capitalize text-[10px]"
                                            >
                                                {lead.status}
                                            </Badge>
                                        </td>
                                        <td className="px-5 py-3.5 text-slate-500">
                                            {new Date(lead.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-5 py-3.5 text-right">
                                            <Link href={`/admin/leads?id=${lead.id}`}>
                                                <Button variant="outline" size="sm" className="h-7 text-xs">
                                                    Manage
                                                </Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                                        No inquiries recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </AdminLayout>
    );
}
