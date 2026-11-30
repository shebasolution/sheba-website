import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { User } from '@/types';
import { Button } from '@/components/ui/button';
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

            <DataTable
                className="max-w-5xl"
                footer={
                    activities.last_page > 1 ? (
                        <>
                            <span className="text-slate-500 dark:text-slate-400">
                                Total {activities.total} logged events
                            </span>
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
                        </>
                    ) : undefined
                }
            >
                <TableHead>
                    <tr>
                        <TableHeadCell>Actor / Administrator</TableHeadCell>
                        <TableHeadCell>Action Description</TableHeadCell>
                        <TableHeadCell>Target Entity</TableHeadCell>
                        <TableHeadCell>Timestamp</TableHeadCell>
                    </tr>
                </TableHead>
                <TableBody>
                    {activityList.length > 0 ? (
                        activityList.map((a) => (
                            <TableRow key={a.id}>
                                <TableCell>
                                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                                        <div className="w-7 h-7 rounded-full bg-brand-500/12 border border-brand-500/20 text-brand-600 dark:text-brand-400 font-bold flex items-center justify-center text-[11px] shrink-0">
                                            {(a.causer?.name || 'S').charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div>{a.causer?.name || 'System Auto'}</div>
                                            {a.causer && (
                                                <div className="text-[10px] font-normal text-slate-500 dark:text-slate-400">
                                                    {a.causer.email}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell className="font-medium text-slate-800 dark:text-slate-200">
                                    {a.description}
                                </TableCell>

                                <TableCell>
                                    {a.subject_type ? (
                                        <Badge variant="brand" className="text-[10px] font-mono">
                                            {a.subject_type.split('\\').pop()}
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline" className="text-[10px] font-mono">
                                            General
                                        </Badge>
                                    )}
                                </TableCell>

                                <TableCell className="text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
                                    {new Date(a.created_at).toLocaleString()}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableEmptyState
                            colSpan={4}
                            icon={<Activity className="w-5 h-5" />}
                            title="No logged events"
                            description="Administrator changes and status updates will appear chronologically here."
                        />
                    )}
                </TableBody>
            </DataTable>
        </AdminLayout>
    );
}
