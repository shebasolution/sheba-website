import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { ClientLogo } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Globe, Save, X, ExternalLink } from 'lucide-react';

interface ClientsProps {
    clients?: ClientLogo[];
}

export default function Index({ clients = [] }: ClientsProps) {
    const clientList = clients ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, reset, errors } = useForm({
        name: '',
        industry: '',
        website_url: '',
        is_featured: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/clients', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this client partner?')) {
            router.delete(`/admin/clients/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Clients & Brand Trust Strip"
            subtitle="Manage enterprise partner names, industries, and logo trust strips."
            action={
                <Button onClick={() => setIsModalOpen(true)} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Client Partner
                </Button>
            }
        >
            <Head title="Clients - Sheba Admin" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {clientList.map((c) => (
                    <Card key={c.id} className="p-4 flex items-center justify-between hover:border-amber-500/40 transition">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold flex items-center justify-center">
                                {c.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                                    {c.name}
                                </h4>
                                <p className="text-[11px] text-slate-500">
                                    {c.industry}
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs text-red-500 hover:text-red-600"
                            onClick={() => handleDelete(c.id)}
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                    </Card>
                ))}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-md p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Add Client Partner
                            </h3>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Company / Partner Name *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Nile Freight & Logistics"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Industry *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Logistics & Supply Chain"
                                    value={data.industry}
                                    onChange={(e) => setData('industry', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Website URL (Optional)
                                </label>
                                <Input
                                    placeholder="https://..."
                                    value={data.website_url}
                                    onChange={(e) => setData('website_url', e.target.value)}
                                />
                            </div>

                            <div className="pt-2">
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                                    />
                                    <span>Display in Homepage Trust Strip</span>
                                </label>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    Add Partner
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
