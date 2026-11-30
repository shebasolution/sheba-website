import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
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
import { Download, Mail, Bell, CheckCircle2 } from 'lucide-react';
import { toUrl } from '@/lib/url';

interface Subscriber {
    id: number;
    email: string;
    is_verified: boolean;
    created_at: string;
}

interface PaginatedSubscribers {
    data: Subscriber[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

interface SubscribersProps {
    subscribers?: PaginatedSubscribers;
}

export default function Index({ subscribers = { data: [], current_page: 1, last_page: 1, prev_page_url: null, next_page_url: null, total: 0 } }: SubscribersProps) {
    const subscriberList = subscribers?.data ?? [];
    return (
        <AdminLayout
            title="Newsletter & Engineering Dispatch Subscribers"
            subtitle="Audience enrolled in technical research reports, Agentic AI updates, and announcements."
            action={
                <a href={toUrl('/admin/subscribers/export/csv')} download>
                    <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1.5" />
                        Export CSV
                    </Button>
                </a>
            }
        >
            <Head title="Subscribers - Sheba Admin" />

            <DataTable
                className="max-w-4xl"
                footer={
                    subscribers.last_page > 1 ? (
                        <>
                            <span className="text-slate-500 dark:text-slate-400">
                                Total {subscribers.total} subscribers
                            </span>
                            <div className="flex gap-2">
                                {subscribers.prev_page_url && (
                                    <Link href={subscribers.prev_page_url}>
                                        <Button variant="outline" size="sm">Previous</Button>
                                    </Link>
                                )}
                                {subscribers.next_page_url && (
                                    <Link href={subscribers.next_page_url}>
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
                        <TableHeadCell>Subscriber Email</TableHeadCell>
                        <TableHeadCell>Status</TableHeadCell>
                        <TableHeadCell>Subscribed On</TableHeadCell>
                    </tr>
                </TableHead>
                <TableBody>
                    {subscriberList.length > 0 ? (
                        subscriberList.map((s) => (
                            <TableRow key={s.id}>
                                <TableCell>
                                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                            <Mail className="w-3.5 h-3.5" />
                                        </span>
                                        <span>{s.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={s.is_verified ? 'success' : 'outline'} className="text-[10px]">
                                        {s.is_verified ? 'Verified' : 'Pending'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
                                    {new Date(s.created_at).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableEmptyState
                            colSpan={3}
                            icon={<Mail className="w-5 h-5" />}
                            title="No subscribers yet"
                            description="Newsletter signups from the public website will appear here."
                        />
                    )}
                </TableBody>
            </DataTable>
        </AdminLayout>
    );
}
