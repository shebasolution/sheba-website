import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Announcement } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit2, Trash2, Megaphone, Save, X } from 'lucide-react';

interface AnnouncementsProps {
    announcements?: Announcement[];
}

export default function Index({ announcements = [] }: AnnouncementsProps) {
    const list = announcements ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<Announcement | null>(null);

    const { data, setData, post, put, processing, reset } = useForm({
        title: '',
        summary: '',
        content: '',
        badge: 'Update',
        link_url: '',
        is_published: true,
        expires_at: '',
    });

    const openCreate = () => {
        setEditing(null);
        reset();
        setIsModalOpen(true);
    };

    const openEdit = (item: Announcement) => {
        setEditing(item);
        setData({
            title: item.title,
            summary: item.summary,
            content: item.content || '',
            badge: item.badge || '',
            link_url: item.link_url || '',
            is_published: Boolean(item.is_published),
            expires_at: item.expires_at ? item.expires_at.slice(0, 10) : '',
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editing) {
            put(`/admin/announcements/${editing.id}`, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post('/admin/announcements', {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this announcement?')) {
            router.delete(`/admin/announcements/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Announcements Management"
            subtitle="Publish official announcements shown on the website and retrieved by Sheba AI."
            action={
                <Button onClick={openCreate} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Announcement
                </Button>
            }
        >
            <Head title="Announcements - Sheba Admin" />

            <div className="space-y-4 max-w-4xl">
                {list.length === 0 ? (
                    <Card className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                        No announcements created yet.
                    </Card>
                ) : (
                    list.map((item) => (
                        <Card key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                    {item.badge && <Badge variant="brand" className="text-[10px]">{item.badge}</Badge>}
                                    <Badge variant={item.is_published ? 'success' : 'secondary'} className="text-[10px]">
                                        {item.is_published ? 'Published' : 'Draft'}
                                    </Badge>
                                    {item.expires_at && (
                                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                            Expires: {new Date(item.expires_at).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                                    <Megaphone className="w-4 h-4 text-brand-500 shrink-0" />
                                    <span>{item.title}</span>
                                </h3>
                                <p className="text-xs text-slate-600 dark:text-slate-300">{item.summary}</p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => openEdit(item)}>
                                    <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(item.id)}
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-lg p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                {editing ? 'Edit Announcement' : 'New Announcement'}
                            </h3>
                            <button type="button" onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Title *
                                </label>
                                <Input required value={data.title} onChange={(e) => setData('title', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Badge Label
                                    </label>
                                    <Input placeholder="New / Notice" value={data.badge} onChange={(e) => setData('badge', e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Link URL (Optional)
                                    </label>
                                    <Input placeholder="/products/sheba-card" value={data.link_url} onChange={(e) => setData('link_url', e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Summary (Shown in Banner &amp; AI) *
                                </label>
                                <Textarea required rows={2} value={data.summary} onChange={(e) => setData('summary', e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Additional Details (For AI Knowledge Retrieval)
                                </label>
                                <Textarea rows={3} value={data.content} onChange={(e) => setData('content', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Expiration Date (Optional)
                                    </label>
                                    <Input type="date" value={data.expires_at} onChange={(e) => setData('expires_at', e.target.value)} />
                                </div>
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 pt-4 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_published}
                                        onChange={(e) => setData('is_published', e.target.checked)}
                                    />
                                    <span>Publish publicly</span>
                                </label>
                            </div>
                            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                                <Button type="submit" variant="brand" disabled={processing}>
                                    <Save className="w-4 h-4 mr-1.5" /> Save
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}

