import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { TeamMember } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Save, X, Users, Globe, ExternalLink } from 'lucide-react';

interface TeamProps {
    team?: TeamMember[];
}

export default function Index({ team = [] }: TeamProps) {
    const teamList = team ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, reset, errors } = useForm({
        name: '',
        role: '',
        bio: '',
        linkedin_url: '',
        twitter_url: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/team', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Remove this team member?')) {
            router.delete(`/admin/team/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Engineering Leadership & Team CMS"
            subtitle="Manage architect profiles, specializations, and public bio profiles."
            action={
                <Button onClick={() => setIsModalOpen(true)} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Team Member
                </Button>
            }
        >
            <Head title="Team CMS - Sheba Admin" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamList.map((m) => (
                    <Card key={m.id} className="p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition">
                        <div className="space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold flex items-center justify-center text-lg">
                                {m.name ? m.name.charAt(0) : '?'}
                            </div>

                            <div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                    {m.name}
                                </h3>
                                <p className="text-xs font-semibold text-amber-500 mt-0.5">
                                    {m.role}
                                </p>
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                {m.bio}
                            </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                {m.linkedin_url && (
                                    <a href={m.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500">
                                        <Globe className="w-3.5 h-3.5" />
                                    </a>
                                )}
                                {m.twitter_url && (
                                    <a href={m.twitter_url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500">
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                )}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs text-red-500 hover:text-red-600"
                                onClick={() => handleDelete(m.id)}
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
                                Add Team Member
                            </h3>
                            <button onClick={() => setIsModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Full Name *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Yonas Girma"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Title / Role *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Lead Systems Architect"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Engineering Bio *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="Specializations, background, and architectural experience..."
                                    value={data.bio}
                                    onChange={(e) => setData('bio', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        LinkedIn URL
                                    </label>
                                    <Input
                                        placeholder="https://linkedin.com/in/..."
                                        value={data.linkedin_url}
                                        onChange={(e) => setData('linkedin_url', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Twitter/X URL
                                    </label>
                                    <Input
                                        placeholder="https://x.com/..."
                                        value={data.twitter_url}
                                        onChange={(e) => setData('twitter_url', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    Add Member
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
