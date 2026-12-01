import React, { useRef, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { TeamMember } from '@/types';
import { toUrl } from '@/lib/url';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Plus,
    Trash2,
    Save,
    X,
    Users,
    Globe,
    ExternalLink,
    Pencil,
    UploadCloud,
    Eye,
    Check,
} from 'lucide-react';

interface TeamProps {
    team?: TeamMember[];
}

interface TeamFormData {
    name: string;
    role: string;
    bio: string;
    linkedin_url: string;
    twitter_url: string;
    sort_order: number | string;
    is_active: boolean;
    photo: File | null;
    remove_photo: boolean;
}

export default function Index({ team = [] }: TeamProps) {
    const teamList = team ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const { data, setData, post, processing, reset, errors, clearErrors } = useForm<TeamFormData>({
        name: '',
        role: '',
        bio: '',
        linkedin_url: '',
        twitter_url: '',
        sort_order: teamList.length + 1,
        is_active: true,
        photo: null,
        remove_photo: false,
    });

    const openAddModal = () => {
        setEditingMember(null);
        setPreviewUrl(null);
        setData({
            name: '',
            role: '',
            bio: '',
            linkedin_url: '',
            twitter_url: '',
            sort_order: teamList.length + 1,
            is_active: true,
            photo: null,
            remove_photo: false,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const openEditModal = (member: TeamMember) => {
        setEditingMember(member);
        setPreviewUrl(member.photo_url ? toUrl(member.photo_url) : null);
        setData({
            name: member.name,
            role: member.role,
            bio: member.bio,
            linkedin_url: member.linkedin_url || '',
            twitter_url: member.twitter_url || '',
            sort_order: member.sort_order ?? 0,
            is_active: member.is_active !== false,
            photo: null,
            remove_photo: false,
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setData('photo', file);
            setData('remove_photo', false);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleRemovePhoto = () => {
        setData('photo', null);
        setData('remove_photo', true);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const endpoint = editingMember ? `/admin/team/${editingMember.id}` : '/admin/team';

        post(endpoint, {
            forceFormData: true,
            onSuccess: () => {
                setIsModalOpen(false);
                setEditingMember(null);
                setPreviewUrl(null);
                reset();
            },
        });
    };

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Remove "${name}" from the team?`)) {
            router.delete(`/admin/team/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Team & Leadership CMS"
            subtitle="Manage Sheba Solutions team member names, photos, positions, and short bios displayed on the public Teams page."
            action={
                <div className="flex items-center gap-2">
                    <Link href="/team" target="_blank">
                        <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1.5" />
                            View Public Page
                        </Button>
                    </Link>
                    <Button onClick={openAddModal} size="sm">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add Team Member
                    </Button>
                </div>
            }
        >
            <Head title="Team CMS - Sheba Admin" />

            {teamList.length === 0 ? (
                <Card className="p-12 text-center border-dashed">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                        <Users className="w-7 h-7" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        No Team Members Added Yet
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                        Add your team members with their photo, position, and short bio to display them on the public Teams page.
                    </p>
                    <Button onClick={openAddModal} size="sm">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add First Team Member
                    </Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {teamList.map((m) => (
                        <Card
                            key={m.id}
                            className="p-6 flex flex-col justify-between space-y-4 hover:border-brand-500/40 transition"
                        >
                            <div className="space-y-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        {m.photo_url ? (
                                            <img
                                                src={toUrl(m.photo_url)}
                                                alt={m.name}
                                                className="w-14 h-14 rounded-2xl object-cover object-top border border-slate-200 dark:border-slate-700 shrink-0"
                                            />
                                        ) : (
                                            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 font-bold flex items-center justify-center text-lg shrink-0">
                                                {m.name ? m.name.charAt(0).toUpperCase() : '?'}
                                            </div>
                                        )}

                                        <div className="min-w-0">
                                            <h3 className="font-bold text-base text-slate-900 dark:text-white truncate">
                                                {m.name}
                                            </h3>
                                            <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5 truncate">
                                                {m.role}
                                            </p>
                                        </div>
                                    </div>

                                    <span
                                        className={
                                            m.is_active !== false
                                                ? 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0'
                                                : 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/20 shrink-0'
                                        }
                                    >
                                        {m.is_active !== false ? 'Visible' : 'Hidden'}
                                    </span>
                                </div>

                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                    {m.bio}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                                    <span>Order #{m.sort_order ?? 0}</span>
                                    {m.linkedin_url && (
                                        <a
                                            href={m.linkedin_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="LinkedIn"
                                            className="hover:text-brand-500"
                                        >
                                            <Globe className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                    {m.twitter_url && (
                                        <a
                                            href={m.twitter_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="Twitter / X"
                                            className="hover:text-brand-500"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                </div>

                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 px-2.5 text-xs"
                                        onClick={() => openEditModal(m)}
                                        aria-label={`Edit ${m.name}`}
                                    >
                                        <Pencil className="w-3.5 h-3.5 mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 px-2 text-xs text-red-500 hover:text-red-600"
                                        onClick={() => handleDelete(m.id, m.name)}
                                        aria-label={`Delete ${m.name}`}
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* ADD / EDIT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <Card className="w-full max-w-lg p-6 space-y-4 shadow-2xl my-8">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                {editingMember ? 'Edit Team Member' : 'Add Team Member'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Photo Upload */}
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-2">
                                    Profile Photo
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center shrink-0">
                                        {previewUrl ? (
                                            <img
                                                src={previewUrl}
                                                alt="Preview"
                                                className="w-full h-full object-cover object-top"
                                            />
                                        ) : (
                                            <Users className="w-7 h-7 text-slate-400" />
                                        )}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/png,image/jpeg,image/webp"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => fileInputRef.current?.click()}
                                            >
                                                <UploadCloud className="w-3.5 h-3.5 mr-1.5" />
                                                {previewUrl ? 'Change Photo' : 'Upload Photo'}
                                            </Button>
                                            {previewUrl && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    className="text-red-500 hover:text-red-600"
                                                    onClick={handleRemovePhoto}
                                                >
                                                    Remove
                                                </Button>
                                            )}
                                        </div>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                            PNG, JPG, or WEBP up to 5MB. Portrait or square photo recommended.
                                        </p>
                                        {errors.photo && (
                                            <p className="text-xs text-red-500">{errors.photo}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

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
                                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Position / Role *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Chief Executive Officer & Lead Architect"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                />
                                {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Short Bio *
                                </label>
                                <Textarea
                                    required
                                    rows={3}
                                    placeholder="Short background, expertise, and leadership focus..."
                                    value={data.bio}
                                    onChange={(e) => setData('bio', e.target.value)}
                                />
                                {errors.bio && <p className="text-xs text-red-500 mt-1">{errors.bio}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        LinkedIn URL
                                    </label>
                                    <Input
                                        placeholder="https://linkedin.com/in/..."
                                        value={data.linkedin_url}
                                        onChange={(e) => setData('linkedin_url', e.target.value)}
                                    />
                                    {errors.linkedin_url && (
                                        <p className="text-xs text-red-500 mt-1">{errors.linkedin_url}</p>
                                    )}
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
                                    {errors.twitter_url && (
                                        <p className="text-xs text-red-500 mt-1">{errors.twitter_url}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Display Order
                                    </label>
                                    <Input
                                        type="number"
                                        min={0}
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', Number(e.target.value))}
                                    />
                                </div>
                                <div className="pt-4">
                                    <label className="inline-flex items-center gap-2 cursor-pointer select-none text-sm font-medium text-slate-700 dark:text-slate-200">
                                        <button
                                            type="button"
                                            role="checkbox"
                                            aria-checked={data.is_active}
                                            onClick={() => setData('is_active', !data.is_active)}
                                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                                                data.is_active
                                                    ? 'bg-brand-500 border-brand-500 text-white'
                                                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                                            }`}
                                        >
                                            {data.is_active && <Check className="w-3.5 h-3.5" />}
                                        </button>
                                        <span>Show on Public Teams Page</span>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {editingMember ? 'Save Changes' : 'Add Member'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
