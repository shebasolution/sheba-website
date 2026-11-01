import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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

            <Card className="overflow-hidden max-w-4xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-slate-800/60 uppercase font-semibold text-slate-500 text-[10px] tracking-wider">
                            <tr>
                                <th className="px-5 py-3">Subscriber Email</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3">Subscribed On</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {subscriberList.length > 0 ? (
                                subscriberList.map((s) => (
                                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                        <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <Mail className="w-3.5 h-3.5 text-amber-500" />
                                            <span>{s.email}</span>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <Badge variant={s.is_verified ? 'default' : 'outline'} className="text-[10px]">
                                                {s.is_verified ? 'Verified' : 'Pending'}
                                            </Badge>
                                        </td>
                                        <td className="px-5 py-3.5 text-slate-500 text-[11px]">
                                            {new Date(s.created_at).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-5 py-8 text-center text-slate-500">
                                        No subscribers yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {subscribers.last_page > 1 && (
                    <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="text-slate-500">Total {subscribers.total} subscribers</span>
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
                    </div>
                )}
            </Card>
        </AdminLayout>
    );
}
