import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Post } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Plus,
    Edit2,
    Trash2,
    Eye,
    Save,
    X,
    Clock,
    FileText,
} from 'lucide-react';
import { toUrl } from '@/lib/url';

interface PaginatedPosts {
    data: Post[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
}

interface BlogProps {
    posts?: PaginatedPosts;
}

export default function Index({ posts = { data: [], current_page: 1, last_page: 1, prev_page_url: null, next_page_url: null } }: BlogProps) {
    const postList = posts?.data ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);

    const { data, setData, post, put, reset, errors } = useForm({
        title: '',
        excerpt: '',
        content: '',
        category: 'Agentic AI',
        tags_input: '',
        reading_time_minutes: 5,
        is_published: true,
    });

    const openCreateModal = () => {
        setEditingPost(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (p: Post) => {
        setEditingPost(p);
        setData({
            title: p.title,
            excerpt: p.excerpt,
            content: p.content,
            category: p.category,
            tags_input: p.tags ? p.tags.join(', ') : '',
            reading_time_minutes: p.reading_time_minutes || 5,
            is_published: p.is_published,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const tagsArray = data.tags_input
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

        const payload = {
            title: data.title,
            excerpt: data.excerpt,
            content: data.content,
            category: data.category,
            tags: tagsArray,
            reading_time_minutes: Number(data.reading_time_minutes),
            is_published: data.is_published,
        };

        if (editingPost) {
            router.put(`/admin/blog/${editingPost.id}`, payload, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/blog', payload, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (p: Post) => {
        if (confirm(`Are you sure you want to delete "${p.title}"?`)) {
            router.delete(`/admin/blog/${p.id}`);
        }
    };

    return (
        <AdminLayout
            title="Articles & Engineering Insights CMS"
            subtitle="Publish technical case studies, agentic AI benchmarks, and architectural guides."
            action={
                <Button onClick={openCreateModal} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Article
                </Button>
            }
        >
            <Head title="Blog CMS - Sheba Admin" />

            <div className="space-y-4">
                {postList.map((p) => (
                    <Card key={p.id} className="p-5 hover:border-amber-500/40 transition">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs">
                                    <Badge variant="default" className="text-[10px] capitalize">
                                        {p.category}
                                    </Badge>
                                    <Badge variant={p.is_published ? 'outline' : 'secondary'} className="text-[10px]">
                                        {p.is_published ? 'Published' : 'Draft'}
                                    </Badge>
                                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5" />
                                        {p.reading_time_minutes} min read
                                    </span>
                                </div>

                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    {p.title}
                                </h3>

                                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 max-w-3xl">
                                    {p.excerpt}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 self-end md:self-center">
                                <a
                                    href={toUrl(`/blog/${p.slug}`)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-lg text-slate-400 hover:text-amber-500"
                                >
                                    <Eye className="w-4 h-4" />
                                </a>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs"
                                    onClick={() => openEditModal(p)}
                                >
                                    <Edit2 className="w-3.5 h-3.5 mr-1" />
                                    Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(p)}
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* CREATE / EDIT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                {editingPost ? `Edit: ${editingPost.title}` : 'New Article'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-100"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Article Title *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Architecting Multi-Branch ERPs with Offline-First SQLite"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Category *
                                    </label>
                                    <select
                                        className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                    >
                                        <option value="Agentic AI">Agentic AI</option>
                                        <option value="Enterprise ERP">Enterprise ERP</option>
                                        <option value="Cyber Security">Cyber Security</option>
                                        <option value="Software Architecture">Software Architecture</option>
                                        <option value="Data Analytics">Data Analytics</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Estimated Reading Time (Minutes)
                                    </label>
                                    <Input
                                        type="number"
                                        min="1"
                                        value={data.reading_time_minutes}
                                        onChange={(e) => setData('reading_time_minutes', Number(e.target.value))}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Excerpt / Summary *
                                </label>
                                <Input
                                    required
                                    placeholder="Brief lead paragraph..."
                                    value={data.excerpt}
                                    onChange={(e) => setData('excerpt', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Full Content Body (Markdown or Paragraphs) *
                                </label>
                                <Textarea
                                    required
                                    rows={8}
                                    placeholder="Write your article analysis, architecture diagrams, code blocks..."
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Tags (Comma-separated)
                                </label>
                                <Input
                                    placeholder="Laravel, SQLite, Architecture, Performance"
                                    value={data.tags_input}
                                    onChange={(e) => setData('tags_input', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                                <input
                                    type="checkbox"
                                    id="post_published"
                                    checked={data.is_published}
                                    onChange={(e) => setData('is_published', e.target.checked)}
                                    className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
                                />
                                <label
                                    htmlFor="post_published"
                                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                                >
                                    Publish immediately
                                </label>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {editingPost ? 'Save Article' : 'Publish Article'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
