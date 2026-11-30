import React, { useRef, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { ClientLogo } from '@/types';
import { toUrl } from '@/lib/url';
import { SafeLogo } from '@/components/shared/SafeLogo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Plus,
    Trash2,
    Save,
    X,
    ExternalLink,
    Pencil,
    UploadCloud,
    Image as ImageIcon,
    Building2,
    Check,
} from 'lucide-react';

interface ClientsProps {
    clients?: ClientLogo[];
}

interface ClientFormData {
    name: string;
    industry: string;
    website_url: string;
    is_featured: boolean;
    logo: File | null;
    remove_logo: boolean;
}

export default function Index({ clients = [] }: ClientsProps) {
    const clientList = clients ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<ClientLogo | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const { data, setData, post, processing, reset, errors, clearErrors } = useForm<ClientFormData>({
        name: '',
        industry: '',
        website_url: '',
        is_featured: true,
        logo: null,
        remove_logo: false,
    });

    const openAddModal = () => {
        setEditingClient(null);
        setPreviewUrl(null);
        setData({
            name: '',
            industry: '',
            website_url: '',
            is_featured: true,
            logo: null,
            remove_logo: false,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (client: ClientLogo) => {
        setEditingClient(client);
        setPreviewUrl(client.logo_url ? toUrl(client.logo_url) : null);
        setData({
            name: client.name,
            industry: client.industry,
            website_url: client.website_url || '',
            is_featured: Boolean(client.is_featured),
            logo: null,
            remove_logo: false,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setData('logo', file);
            setData('remove_logo', false);
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
        }
    };

    const handleRemoveLogo = () => {
        setData('logo', null);
        setData('remove_logo', true);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingClient) {
            post(`/admin/clients/${editingClient.id}`, {
                forceFormData: true,
                onSuccess: () => {
                    setIsModalOpen(false);
                    setEditingClient(null);
                    setPreviewUrl(null);
                    reset();
                },
            });
        } else {
            post('/admin/clients', {
                forceFormData: true,
                onSuccess: () => {
                    setIsModalOpen(false);
                    setPreviewUrl(null);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete "${name}"?`)) {
            router.delete(`/admin/clients/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Clients & Brand Trust Strip"
            subtitle="Manage enterprise partner names, industries, and transparent brand logos."
            action={
                <Button onClick={openAddModal} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Client Partner
                </Button>
            }
        >
            <Head title="Clients & Logos - Sheba Admin" />

            {/* Empty State */}
            {clientList.length === 0 ? (
                <Card className="p-12 text-center border-dashed">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                        <Building2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        No Client Partners Yet
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                        Upload transparent logos and details for your clients to showcase them in the homepage trust strip.
                    </p>
                    <Button onClick={openAddModal} size="sm">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add First Client
                    </Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {clientList.map((c) => (
                        <Card
                            key={c.id}
                            className="p-5 flex flex-col justify-between gap-4 hover:border-brand-500/45 hover:shadow-md transition-all group"
                        >
                            {/* Top Centered Logo Area */}
                            <div className="space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                    {c.is_featured ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                            <Check className="w-2.5 h-2.5" /> Homepage Marquee
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                            Hidden
                                        </span>
                                    )}

                                    <div className="flex items-center gap-1 shrink-0">
                                        {c.website_url && (
                                            <a
                                                href={c.website_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="h-7 w-7 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-600 hover:border-brand-500/40 transition-colors"
                                                title={`Visit: ${c.website_url}`}
                                            >
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-7 w-7 p-0 text-slate-600 hover:text-brand-600 dark:text-slate-300 hover:border-brand-500/40"
                                            onClick={() => openEditModal(c)}
                                            title="Edit Details & Logo"
                                        >
                                            <Pencil className="w-3 h-3" />
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-7 w-7 p-0 text-red-500 hover:text-red-600 hover:border-red-500/40"
                                            onClick={() => handleDelete(c.id, c.name)}
                                            title="Delete Client"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </div>

                                <div
                                    className="h-24 w-full rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 p-3 flex items-center justify-center overflow-hidden"
                                    title={c.logo_url ? `${c.name} logo` : `${c.name} fallback`}
                                >
                                    <SafeLogo
                                        src={c.logo_url}
                                        alt={c.name}
                                        className="max-h-14 max-w-[160px] w-auto h-auto filter dark:brightness-110"
                                        fallbackClassName="h-12 w-12 text-lg"
                                    />
                                </div>
                            </div>

                            {/* Bottom Organization Name & Industry */}
                            <div className="text-center pt-1 border-t border-slate-100 dark:border-slate-800/80">
                                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                                    {c.name}
                                </h4>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                    {c.industry}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* ADD / EDIT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <Card className="w-full max-w-lg p-6 space-y-5 shadow-2xl relative">
                        {/* Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                    {editingClient ? 'Edit Client Partner' : 'Add Client Partner'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {editingClient
                                        ? `Editing details for "${editingClient.name}"`
                                        : 'Add a new enterprise partner and upload their logo.'}
                                </p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Logo Upload & Preview Section */}
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1.5">
                                    Client Logo (Transparent PNG / SVG recommended)
                                </label>

                                <div className="flex items-center gap-4">
                                    {/* Preview Box */}
                                    <div
                                        className="w-20 h-20 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-2 flex items-center justify-center shrink-0 relative overflow-hidden bg-slate-50 dark:bg-slate-900"
                                        style={{
                                            backgroundImage:
                                                'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
                                            backgroundSize: '8px 8px',
                                        }}
                                    >
                                        {previewUrl ? (
                                            <img
                                                src={toUrl(previewUrl)}
                                                alt="Logo preview"
                                                onError={() => setPreviewUrl(null)}
                                                className="max-h-full max-w-full object-contain filter dark:brightness-110"
                                            />
                                        ) : (
                                            <div className="text-center text-slate-400 flex flex-col items-center">
                                                <ImageIcon className="w-6 h-6 stroke-1 mb-0.5" />
                                                <span className="text-[9px] uppercase font-semibold">No Logo</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* File Picker Controls */}
                                    <div className="space-y-2 flex-1">
                                        <div className="flex items-center gap-2">
                                            <label className="cursor-pointer">
                                                <input
                                                    ref={fileInputRef}
                                                    type="file"
                                                    accept="image/png,image/svg+xml,image/webp,image/jpeg,image/jpg"
                                                    onChange={handleFileChange}
                                                    className="hidden"
                                                />
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition shadow-xs">
                                                    <UploadCloud className="w-4 h-4 text-brand-500" />
                                                    {previewUrl ? 'Replace Logo' : 'Upload Logo'}
                                                </span>
                                            </label>

                                            {previewUrl && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-xs text-red-500 hover:text-red-600 h-8"
                                                    onClick={handleRemoveLogo}
                                                >
                                                    Remove Logo
                                                </Button>
                                            )}
                                        </div>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                                            Upload a transparent PNG, SVG, or WebP (max 5MB). Transparent logos look best in both light & dark themes.
                                        </p>
                                        {errors.logo && (
                                            <p className="text-xs text-red-500 font-medium">
                                                {errors.logo}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Company Name */}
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
                                {errors.name && (
                                    <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                                )}
                            </div>

                            {/* Industry */}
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
                                {errors.industry && (
                                    <p className="text-xs text-red-500 mt-1">{errors.industry}</p>
                                )}
                            </div>

                            {/* Website URL */}
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Website URL (Optional)
                                </label>
                                <Input
                                    placeholder="https://example.com"
                                    value={data.website_url}
                                    onChange={(e) => setData('website_url', e.target.value)}
                                />
                                {errors.website_url && (
                                    <p className="text-xs text-red-500 mt-1">{errors.website_url}</p>
                                )}
                            </div>

                            {/* Featured in Trust Strip Checkbox */}
                            <div className="pt-1">
                                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
                                    />
                                    <span>Display in Homepage Trust Strip</span>
                                </label>
                            </div>

                            {/* Form Actions */}
                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={processing}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {processing
                                        ? 'Saving...'
                                        : editingClient
                                          ? 'Save Changes'
                                          : 'Add Partner'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
