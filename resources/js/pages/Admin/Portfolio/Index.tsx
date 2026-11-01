import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Project } from '@/types';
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
    FolderKanban,
    Star,
    ExternalLink,
} from 'lucide-react';
import { toUrl } from '@/lib/url';

interface PortfolioProps {
    projects?: Project[];
}

export default function Index({ projects = [] }: PortfolioProps) {
    const projectList = projects ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const { data, setData, post, put, reset, errors } = useForm({
        title: '',
        client_name: '',
        category: 'enterprise',
        excerpt: '',
        challenge: '',
        solution: '',
        tech_stack_input: '',
        live_url: '',
        is_featured: false,
    });

    const openCreateModal = () => {
        setEditingProject(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (project: Project) => {
        setEditingProject(project);
        setData({
            title: project.title,
            client_name: project.client_name,
            category: project.category,
            excerpt: project.excerpt,
            challenge: project.challenge,
            solution: project.solution,
            tech_stack_input: project.tech_stack ? project.tech_stack.join(', ') : '',
            live_url: project.live_url || '',
            is_featured: project.is_featured,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const techStackArray = data.tech_stack_input
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

        const payload = {
            title: data.title,
            client_name: data.client_name,
            category: data.category,
            excerpt: data.excerpt,
            challenge: data.challenge,
            solution: data.solution,
            tech_stack: techStackArray,
            live_url: data.live_url || null,
            is_featured: data.is_featured,
        };

        if (editingProject) {
            router.put(`/admin/portfolio/${editingProject.id}`, payload, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/portfolio', payload, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (project: Project) => {
        if (confirm(`Are you sure you want to delete "${project.title}"?`)) {
            router.delete(`/admin/portfolio/${project.id}`);
        }
    };

    return (
        <AdminLayout
            title="Portfolio & Case Studies CMS"
            subtitle="Manage production deployments, client metrics, and tech stacks."
            action={
                <Button onClick={openCreateModal} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Case Study
                </Button>
            }
        >
            <Head title="Portfolio CMS - Sheba Admin" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectList.map((project) => (
                    <Card
                        key={project.id}
                        className="p-6 flex flex-col justify-between hover:border-amber-500/40 transition group"
                    >
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Badge variant="default" className="text-[10px] capitalize">
                                    {project.category}
                                </Badge>
                                {project.is_featured && (
                                    <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-500">
                                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                                        Featured
                                    </span>
                                )}
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    {project.title}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Client: {project.client_name}
                                </p>
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                                {project.excerpt}
                            </p>

                            {/* Results */}
                            {project.results && project.results.length > 0 && (
                                <div className="grid grid-cols-2 gap-2 pt-1">
                                    {project.results.slice(0, 2).map((r, i) => (
                                        <div key={i} className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                                            <div className="font-bold text-amber-500">{r.metric}</div>
                                            <div className="text-slate-500 truncate">{r.label}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <a
                                href={toUrl(`/portfolio/${project.slug}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-slate-500 hover:text-amber-500 inline-flex items-center gap-1"
                            >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Preview</span>
                            </a>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs"
                                    onClick={() => openEditModal(project)}
                                >
                                    <Edit2 className="w-3.5 h-3.5 mr-1" />
                                    Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(project)}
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
                    <Card className="w-full max-w-xl p-6 max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                {editingProject ? `Edit: ${editingProject.title}` : 'New Case Study'}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-100"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Project Title *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. Sheba Hospital Management"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Client Name *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. Sheba Health Network"
                                        value={data.client_name}
                                        onChange={(e) => setData('client_name', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Industry Category *
                                    </label>
                                    <select
                                        className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                    >
                                        <option value="enterprise">Enterprise ERP</option>
                                        <option value="beauty">Beauty & Salons</option>
                                        <option value="healthcare">Healthcare & Clinics</option>
                                        <option value="education">Education & Schools</option>
                                        <option value="fitness">Fitness & Gyms</option>
                                        <option value="ai">Agentic AI</option>
                                        <option value="analytics">Data Analytics</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Live Demo URL (Optional)
                                    </label>
                                    <Input
                                        placeholder="https://..."
                                        value={data.live_url}
                                        onChange={(e) => setData('live_url', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Summary / Excerpt *
                                </label>
                                <Input
                                    required
                                    placeholder="One sentence summary of the deployment..."
                                    value={data.excerpt}
                                    onChange={(e) => setData('excerpt', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    The Challenge *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="Operational bottle-necks before our solution..."
                                    value={data.challenge}
                                    onChange={(e) => setData('challenge', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Our Engineering Solution *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="Architecture, offline sync, microservices delivered..."
                                    value={data.solution}
                                    onChange={(e) => setData('solution', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Tech Stack (Comma-separated)
                                </label>
                                <Input
                                    placeholder="Laravel 12, React 19, SQLite, Docker, Python"
                                    value={data.tech_stack_input}
                                    onChange={(e) => setData('tech_stack_input', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                                <input
                                    type="checkbox"
                                    id="proj_featured"
                                    checked={data.is_featured}
                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                    className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
                                />
                                <label
                                    htmlFor="proj_featured"
                                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                                >
                                    Feature on Public Homepage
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
                                    {editingProject ? 'Save Case Study' : 'Publish Project'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
