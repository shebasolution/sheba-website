import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { toUrl } from '@/lib/url';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Upload,
    Trash2,
    Copy,
    Check,
    Image as ImageIcon,
    FileText,
    ExternalLink,
} from 'lucide-react';

interface MediaItem {
    name: string;
    url: string;
    size: string;
    created_at: string;
}

interface MediaProps {
    media?: MediaItem[];
}

export default function Index({ media = [] }: MediaProps) {
    const mediaList = media ?? [];
    const [copiedName, setCopiedName] = useState<string | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm<{
        file: File | null;
        alt_text: string;
    }>({
        file: null,
        alt_text: '',
    });

    const handleUpload = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.file) return;

        post('/admin/media', {
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (filename: string) => {
        if (confirm(`Permanently delete "${filename}"?`)) {
            router.delete(`/admin/media/${filename}`);
        }
    };

    const handleCopyUrl = (url: string, name: string) => {
        navigator.clipboard.writeText(url);
        setCopiedName(name);
        setTimeout(() => setCopiedName(null), 2000);
    };

    return (
        <AdminLayout
            title="Media Library & Asset Storage"
            subtitle="Secure file uploads for project screenshots, team photos, and brand assets."
        >
            <Head title="Media Library - Sheba Admin" />

            {/* Upload Area */}
            <Card className="p-6 mb-8 border-dashed border-2 border-brand-500/35">
                <form onSubmit={handleUpload} className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex-1 w-full">
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Upload Asset (JPG, PNG, WebP, SVG, PDF - max 10MB)
                        </label>
                        <Input
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)}
                        />
                        {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}
                    </div>

                    <div className="w-full sm:w-auto self-end">
                        <Button
                            type="submit"
                            size="lg"
                            disabled={!data.file || processing}
                            className="w-full sm:w-auto"
                        >
                            <Upload className="w-4 h-4 mr-2" />
                            {processing ? 'Uploading...' : 'Upload Asset'}
                        </Button>
                    </div>
                </form>
            </Card>

            {/* Media Grid */}
            {mediaList.length === 0 ? (
                <div className="text-center py-16">
                    <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-500 dark:text-slate-400 text-sm">No uploaded media files yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {mediaList.map((item) => (
                        <Card key={item.name} className="overflow-hidden flex flex-col justify-between group">
                            <div className="aspect-square bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden relative p-3">
                                {item.name.match(/\.(jpg|jpeg|png|webp|svg)$/i) ? (
                                    <img
                                        src={toUrl(item.url)}
                                        alt={item.name}
                                        loading="lazy"
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center text-slate-400">
                                        <FileText className="w-10 h-10 mb-1" />
                                        <span className="text-[10px] uppercase font-mono">Document</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-3 space-y-2">
                                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                    {item.name}
                                </div>
                                <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                                    <span>{item.size}</span>
                                    <span>{item.created_at}</span>
                                </div>

                                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 text-xs"
                                        onClick={() => handleCopyUrl(item.url, item.name)}
                                    >
                                        {copiedName === item.name ? (
                                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                                        ) : (
                                            <Copy className="w-3.5 h-3.5 mr-1" />
                                        )}
                                        <span>{copiedName === item.name ? 'Copied' : 'URL'}</span>
                                    </Button>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 text-xs text-red-500 hover:text-red-600"
                                        onClick={() => handleDelete(item.name)}
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
