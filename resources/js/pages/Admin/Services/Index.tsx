import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Service } from '@/types';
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
    CheckCircle2,
    X,
    Layers,
    Save,
    Sparkles,
} from 'lucide-react';
import { toUrl } from '@/lib/url';

interface ServicesProps {
    services?: Service[];
}

export default function Index({ services = [] }: ServicesProps) {
    const serviceList = services ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        tagline: '',
        description: '',
        icon: 'Layers',
        tech_stack_input: '',
        is_active: true,
        meta_title: '',
        meta_description: '',
    });

    const openCreateModal = () => {
        setEditingService(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (service: Service) => {
        setEditingService(service);
        setData({
            name: service.name,
            tagline: service.tagline,
            description: service.description,
            icon: service.icon || 'Layers',
            tech_stack_input: service.tech_stack ? service.tech_stack.join(', ') : '',
            is_active: service.is_active,
            meta_title: service.meta_title || '',
            meta_description: service.meta_description || '',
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
            name: data.name,
            tagline: data.tagline,
            description: data.description,
            icon: data.icon,
            tech_stack: techStackArray,
            is_active: data.is_active,
            meta_title: data.meta_title || null,
            meta_description: data.meta_description || null,
        };

        if (editingService) {
            router.put(`/admin/services/${editingService.id}`, payload, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/services', payload, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (service: Service) => {
        if (confirm(`Are you sure you want to delete "${service.name}"?`)) {
            router.delete(`/admin/services/${service.id}`);
        }
    };

    return (
        <AdminLayout
            title="Services & Capabilities CMS"
            subtitle="Manage public service offerings, architectural specifications, and tech tags."
            action={
                <Button onClick={openCreateModal} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Capability
                </Button>
            }
        >
            <Head title="Services CMS - Sheba Admin" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceList.map((service) => (
                    <Card
                        key={service.id}
                        className="p-6 flex flex-col justify-between hover:border-amber-500/40 transition group"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 font-bold">
                                    <Layers className="w-5 h-5" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant={service.is_active ? 'default' : 'outline'}
                                        className="text-[10px]"
                                    >
                                        {service.is_active ? 'Active' : 'Draft'}
                                    </Badge>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    {service.name}
                                </h3>
                                <p className="text-xs font-semibold text-amber-500 mt-0.5">
                                    {service.tagline}
                                </p>
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                                {service.description}
                            </p>

                            {/* Tech Stack */}
                            {service.tech_stack && service.tech_stack.length > 0 && (
                                <div className="flex flex-wrap gap-1 pt-2">
                                    {service.tech_stack.slice(0, 4).map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-0.5 text-[10px] rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <a
                                href={toUrl(`/services/${service.slug}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-slate-500 dark:text-slate-400 hover:text-amber-500 inline-flex items-center gap-1"
                            >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Preview</span>
                            </a>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs"
                                    onClick={() => openEditModal(service)}
                                >
                                    <Edit2 className="w-3.5 h-3.5 mr-1" />
                                    Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(service)}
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
                                {editingService ? `Edit: ${editingService.name}` : 'Create New Service'}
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
                                    Service Name *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Enterprise ERP Systems"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Tagline *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Multi-Branch Operations & Accounting Engine"
                                    value={data.tagline}
                                    onChange={(e) => setData('tagline', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Description *
                                </label>
                                <Textarea
                                    required
                                    rows={4}
                                    placeholder="Detailed overview of what this engineering capability delivers..."
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Technology Stack Tags (Comma separated)
                                </label>
                                <Input
                                    placeholder="Laravel 12, PostgreSQL, Redis, Docker, React"
                                    value={data.tech_stack_input}
                                    onChange={(e) => setData('tech_stack_input', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        SEO Meta Title
                                    </label>
                                    <Input
                                        placeholder="Service SEO title"
                                        value={data.meta_title}
                                        onChange={(e) => setData('meta_title', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        SEO Meta Description
                                    </label>
                                    <Input
                                        placeholder="Short search description"
                                        value={data.meta_description}
                                        onChange={(e) => setData('meta_description', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                                <input
                                    type="checkbox"
                                    id="service_is_active"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
                                />
                                <label
                                    htmlFor="service_is_active"
                                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                                >
                                    Publish service on public website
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
                                    {editingService ? 'Save Updates' : 'Create Service'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
