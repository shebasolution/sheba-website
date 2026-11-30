import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Testimonial } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Star, Save, X, MessageSquareQuote } from 'lucide-react';

interface TestimonialsProps {
    testimonials?: Testimonial[];
}

export default function Index({ testimonials = [] }: TestimonialsProps) {
    const testimonialList = testimonials ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, reset, errors } = useForm({
        client_name: '',
        client_title: '',
        company_name: '',
        quote: '',
        rating: 5,
        is_featured: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/testimonials', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this testimonial?')) {
            router.delete(`/admin/testimonials/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Client Testimonials CMS"
            subtitle="Manage enterprise client endorsements, ratings, and executive quotes."
            action={
                <Button onClick={() => setIsModalOpen(true)} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Testimonial
                </Button>
            }
        >
            <Head title="Testimonials - Sheba Admin" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonialList.map((t) => (
                    <Card key={t.id} className="p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <div className="flex gap-1 text-amber-400">
                                    {[...Array(t.rating || 5)].map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                                    ))}
                                </div>
                                {t.is_featured && (
                                    <Badge variant="default" className="text-[10px]">
                                        Featured
                                    </Badge>
                                )}
                            </div>

                            <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                                "{t.quote}"
                            </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <div>
                                <div className="font-bold text-xs text-slate-900 dark:text-white">
                                    {t.client_name}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                    {t.client_title}, {t.company_name}
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs text-red-500 hover:text-red-600"
                                onClick={() => handleDelete(t.id)}
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-lg p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Add Client Testimonial
                            </h3>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Executive Name *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Dr. Dawit Wolde"
                                    value={data.client_name}
                                    onChange={(e) => setData('client_name', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Executive Title *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. Chief Medical Director"
                                        value={data.client_title}
                                        onChange={(e) => setData('client_title', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Company Name *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. Sheba Health Network"
                                        value={data.company_name}
                                        onChange={(e) => setData('company_name', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Testimonial Quote *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="Describe the operational impact or software speed..."
                                    value={data.quote}
                                    onChange={(e) => setData('quote', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                                    />
                                    <span>Feature on Homepage</span>
                                </label>

                                <div className="flex items-center gap-1">
                                    <span className="text-xs text-slate-500">Rating:</span>
                                    <select
                                        className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-800 border"
                                        value={data.rating}
                                        onChange={(e) => setData('rating', Number(e.target.value))}
                                    >
                                        <option value={5}>5 Stars</option>
                                        <option value={4}>4 Stars</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    Save Testimonial
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
