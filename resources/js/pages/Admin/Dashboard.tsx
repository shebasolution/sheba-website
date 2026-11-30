import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Lead } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    DataTable,
    TableBody,
    TableCell,
    TableEmptyState,
    TableHead,
    TableHeadCell,
    TableRow,
} from '@/components/ui/table';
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
                <Card className="p-5 space-y-2 sheba-card-interactive">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span>Total Pipeline Leads</span>
                        <div className="w-9 h-9 rounded-xl bg-brand-500/12 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                            <Inbox className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalLeads}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+{safeMetrics.newLeads} new awaiting review</span>
                    </div>
                </Card>

                <Card className="p-5 space-y-2 sheba-card-interactive">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span>Project Estimations</span>
                        <div className="w-9 h-9 rounded-xl bg-cyan-500/12 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                            <Calculator className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalQuotes}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        Recorded scope inquiries
                    </div>
                </Card>

                <Card className="p-5 space-y-2 sheba-card-interactive">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span>Active Services</span>
                        <div className="w-9 h-9 rounded-xl bg-brand-500/12 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                            <Layers className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalServices}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        Public Enterprise Capabilities
                    </div>
                </Card>

                <Card className="p-5 space-y-2 sheba-card-interactive">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <span>Case Studies &amp; Articles</span>
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/12 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                            <FolderKanban className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                        {safeMetrics.totalProjects + safeMetrics.totalPosts}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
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
                                <p className="text-xs text-slate-500 dark:text-slate-400">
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
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Framework</span>
                                <span className="font-mono font-bold text-amber-500">Laravel 12.70</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Frontend Engine</span>
                                <span className="font-mono font-bold text-cyan-400">Inertia v2 + React 19</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">CSS Styling</span>
                                <span className="font-mono font-bold text-purple-400">Tailwind v4 Engine</span>
                            </div>
                            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <span className="text-slate-600 dark:text-slate-300 font-medium">Deployment Type</span>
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
            <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                            Recent CRM Inquiries
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Incoming leads from contact forms and Sheba AI conversations
                        </p>
                    </div>
                    <Link href="/admin/leads">
                        <Button variant="outline" size="sm" className="text-xs">
                            <span>Open Full CRM</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Button>
                    </Link>
                </div>

                <DataTable>
                    <TableHead>
                        <tr>
                            <TableHeadCell>Inquirer / Company</TableHeadCell>
                            <TableHeadCell>Type</TableHeadCell>
                            <TableHeadCell>Service Interest</TableHeadCell>
                            <TableHeadCell>Status</TableHeadCell>
                            <TableHeadCell>Received</TableHeadCell>
                            <TableHeadCell className="text-right">Action</TableHeadCell>
                        </tr>
                    </TableHead>
                    <TableBody>
                        {recentLeads.length > 0 ? (
                            recentLeads.map((lead: Lead) => (
                                <TableRow key={lead.id}>
                                    <TableCell>
                                        <div className="font-bold text-slate-900 dark:text-white">{lead.name}</div>
                                        <div className="text-slate-500 dark:text-slate-400 text-[11px]">
                                            {lead.email} {lead.company ? `· ${lead.company}` : ''}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="capitalize font-medium text-slate-700 dark:text-slate-300">
                                            {lead.type.replace('_', ' ')}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-slate-600 dark:text-slate-300">
                                        {lead.service_interested || 'General Inquiry'}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={statusBadges[lead.status]?.variant || 'brand'}
                                            className="capitalize text-[10px]"
                                        >
                                            {lead.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                        {new Date(lead.created_at).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/admin/leads?id=${lead.id}`}>
                                            <Button variant="outline" size="sm" className="h-7 text-xs">
                                                Manage
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableEmptyState
                                colSpan={6}
                                icon={<Inbox className="w-5 h-5" />}
                                title="No inquiries recorded yet"
                                description="Incoming leads from public contact forms and AI chat will show up here."
                            />
                        )}
                    </TableBody>
                </DataTable>
            </div>
        </AdminLayout>
    );
}
