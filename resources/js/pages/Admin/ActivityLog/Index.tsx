import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Clock, User as UserIcon, Shield } from 'lucide-react';

interface ActivityItem {
    id: number;
    log_name: string;
    description: string;
    subject_type: string | null;
    causer: User | null;
    properties: Record<string, any>;
    created_at: string;
}

interface PaginatedActivities {
    data: ActivityItem[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

interface ActivityLogProps {
    activities?: PaginatedActivities;
}

export default function Index({ activities = { data: [], current_page: 1, last_page: 1, prev_page_url: null, next_page_url: null, total: 0 } }: ActivityLogProps) {
    const activityList = activities?.data ?? [];
    return (
        <AdminLayout
            title="System Audit & Activity Trail"
            subtitle="Immutable chronological log of all administrator actions, content updates, and lead status changes."
        >
            <Head title="Activity Log - Sheba Admin" />

            <Card className="overflow-hidden max-w-5xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800/60 uppercase font-semibold text-slate-500 text-[10px] tracking-wider">
                            <tr>
                                <th className="px-5 py-3">Actor / Administrator</th>
                                <th className="px-5 py-3">Action Description</th>
                                <th className="px-5 py-3">Target Entity</th>
                                <th className="px-5 py-3">Timestamp</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {activityList.length > 0 ? (
                                activityList.map((a) => (
                                    <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                        <td className="px-5 py-3.5">
                                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 font-bold flex items-center justify-center text-[10px]">
                                                    {(a.causer?.name || 'S').charAt(0)}
                                                </div>
                                                <span>{a.causer?.name || 'System Auto'}</span>
                                            </div>
                                            {a.causer && (
                                                <div className="text-[10px] text-slate-500 pl-8">
                                                    {a.causer.email}
                                                </div>
                                            )}
                                        </td>

                                        <td className="px-5 py-3.5 font-medium text-slate-800 dark:text-slate-200">
                                            {a.description}
                                        </td>

                                        <td className="px-5 py-3.5">
                                            {a.subject_type ? (
                                                <Badge variant="outline" className="text-[10px] font-mono">
                                                    {a.subject_type.split('\\').pop()}
                                                </Badge>
                                            ) : (
                                                <span className="text-slate-400 font-mono text-[10px]">General</span>
                                            )}
                                        </td>

                                        <td className="px-5 py-3.5 text-slate-500 text-[11px] whitespace-nowrap">
                                            {new Date(a.created_at).toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                                        No logged events in the audit trail.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {activities.last_page > 1 && (
                    <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-500">Total {activities.total} logged events</span>
                        <div className="flex gap-2">
                            {activities.prev_page_url && (
                                <Link href={activities.prev_page_url}>
                                    <Button variant="outline" size="sm">Previous</Button>
                                </Link>
                            )}
                            {activities.next_page_url && (
                                <Link href={activities.next_page_url}>
                                    <Button variant="outline" size="sm">Next</Button>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </Card>
        </AdminLayout>
    );
}
