import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { FaqItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, HelpCircle, Save, X } from 'lucide-react';

interface FaqsProps {
    faqs?: FaqItem[];
}

export default function Index({ faqs = [] }: FaqsProps) {
    const faqList = faqs ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, reset, errors } = useForm({
        category: 'General',
        question: '',
        answer: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/faqs', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this FAQ item?')) {
            router.delete(`/admin/faqs/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Frequently Asked Questions CMS"
            subtitle="Manage public answers for engineering discovery, licensing, and offline sync."
            action={
                <Button onClick={() => setIsModalOpen(true)} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add FAQ
                </Button>
            }
        >
            <Head title="FAQs CMS - Sheba Admin" />

            <div className="space-y-4 max-w-4xl">
                {faqList.map((f) => (
                    <Card key={f.id} className="p-5 flex items-start justify-between gap-4 hover:border-amber-500/40 transition">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[10px]">
                                    {f.category}
                                </Badge>
                            </div>
                            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                                <span>{f.question}</span>
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                                {f.answer}
                            </p>
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs text-red-500 hover:text-red-600 shrink-0"
                            onClick={() => handleDelete(f.id)}
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                    </Card>
                ))}
            </div>

            {/* MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-lg p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Add FAQ Item
                            </h3>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Category *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Licensing, Technology, Offline Sync"
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Question *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Do clients receive 100% full source code ownership?"
                                    value={data.question}
                                    onChange={(e) => setData('question', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Detailed Answer *
                                </label>
                                <Textarea
                                    required
                                    rows={4}
                                    placeholder="Provide a clear, authoritative explanation..."
                                    value={data.answer}
                                    onChange={(e) => setData('answer', e.target.value)}
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    Save FAQ
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
