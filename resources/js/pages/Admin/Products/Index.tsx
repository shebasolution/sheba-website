import React, { useRef, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Product, ProductFeature } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toUrl } from '@/lib/url';
import {
    Plus,
    Edit2,
    Trash2,
    Eye,
    X,
    Save,
    UploadCloud,
    Box,
    ExternalLink,
} from 'lucide-react';

interface ProductsProps {
    products?: Product[];
}

export default function Index({ products = [] }: ProductsProps) {
    const productList = products ?? [];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm<{
        name: string;
        category: string;
        tagline: string;
        description: string;
        external_url: string;
        highlights_input: string;
        features: ProductFeature[];
        is_featured: boolean;
        is_published: boolean;
        meta_title: string;
        meta_description: string;
        image: File | null;
        remove_image: boolean;
    }>({
        name: '',
        category: 'Enterprise Software',
        tagline: '',
        description: '',
        external_url: '',
        highlights_input: '',
        features: [{ title: '', description: '' }],
        is_featured: true,
        is_published: true,
        meta_title: '',
        meta_description: '',
        image: null,
        remove_image: false,
    });

    const openCreateModal = () => {
        setEditingProduct(null);
        setImagePreview(null);
        setData({
            name: '',
            category: 'Enterprise Software',
            tagline: '',
            description: '',
            external_url: '',
            highlights_input: '',
            features: [{ title: '', description: '' }],
            is_featured: true,
            is_published: true,
            meta_title: '',
            meta_description: '',
            image: null,
            remove_image: false,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (product: Product) => {
        setEditingProduct(product);
        setImagePreview(product.image_url ? toUrl(product.image_url) : null);
        setData({
            name: product.name,
            category: product.category,
            tagline: product.tagline,
            description: product.description,
            external_url: product.external_url || '',
            highlights_input: product.highlights ? product.highlights.join(', ') : '',
            features: product.features && product.features.length > 0 ? product.features : [{ title: '', description: '' }],
            is_featured: Boolean(product.is_featured),
            is_published: Boolean(product.is_published),
            meta_title: product.meta_title || '',
            meta_description: product.meta_description || '',
            image: null,
            remove_image: false,
        });
        setIsModalOpen(true);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setData('image', file);
            setData('remove_image', false);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleRemoveImage = () => {
        setData('image', null);
        setData('remove_image', true);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const addFeatureRow = () => {
        setData('features', [...data.features, { title: '', description: '' }]);
    };

    const updateFeatureRow = (idx: number, field: 'title' | 'description', val: string) => {
        const next = [...data.features];
        next[idx] = { ...next[idx], [field]: val };
        setData('features', next);
    };

    const removeFeatureRow = (idx: number) => {
        setData('features', data.features.filter((_, i) => i !== idx));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const highlights = data.highlights_input
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        const cleanFeatures = data.features.filter((f) => f.title.trim() !== '');

        const payload: Record<string, any> = {
            name: data.name,
            category: data.category,
            tagline: data.tagline,
            description: data.description,
            external_url: data.external_url || null,
            highlights,
            features: cleanFeatures.map((f) => ({ title: f.title, description: f.description })),
            is_featured: data.is_featured,
            is_published: data.is_published,
            meta_title: data.meta_title || null,
            meta_description: data.meta_description || null,
            image: data.image,
            remove_image: data.remove_image,
        };

        if (editingProduct) {
            router.post(`/admin/products/${editingProduct.id}`, payload, {
                forceFormData: true,
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/products', payload, {
                forceFormData: true,
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (product: Product) => {
        if (confirm(`Delete "${product.name}"?`)) {
            router.delete(`/admin/products/${product.id}`);
        }
    };

    return (
        <AdminLayout
            title="Products & Platforms CMS"
            subtitle="Manage official Sheba Solutions software products, images, capabilities, and SEO metadata."
            action={
                <Button onClick={openCreateModal} size="sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    Add Product
                </Button>
            }
        >
            <Head title="Products CMS - Sheba Admin" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productList.map((product) => (
                    <Card key={product.id} className="overflow-hidden flex flex-col justify-between">
                        <div>
                            <div className="h-36 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-hidden">
                                {product.image_url ? (
                                    <img
                                        src={toUrl(product.image_url)}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center text-slate-400">
                                        <Box className="w-8 h-8 mb-1 text-brand-500" />
                                        <span className="text-[10px] uppercase font-mono">No Custom Image</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-5 space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <Badge variant="outline" className="text-[10px]">
                                        {product.category}
                                    </Badge>
                                    <div className="flex items-center gap-1.5">
                                        {product.is_featured && (
                                            <Badge variant="gold" className="text-[10px]">Featured</Badge>
                                        )}
                                        <Badge variant={product.is_published ? 'success' : 'secondary'} className="text-[10px]">
                                            {product.is_published ? 'Published' : 'Draft'}
                                        </Badge>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                                        <span>{product.name}</span>
                                        {product.external_url && (
                                            <a
                                                href={product.external_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-brand-500"
                                            >
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                        )}
                                    </h3>
                                    <p className="text-xs text-brand-600 dark:text-brand-400 mt-0.5 line-clamp-1">
                                        {product.tagline}
                                    </p>
                                </div>

                                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                                    {product.description}
                                </p>
                            </div>
                        </div>

                        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <a
                                href={toUrl(`/products/${product.slug}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-slate-500 dark:text-slate-400 hover:text-brand-500 inline-flex items-center gap-1"
                            >
                                <Eye className="w-3.5 h-3.5" />
                                <span>View</span>
                            </a>

                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => openEditModal(product)}>
                                    <Edit2 className="w-3.5 h-3.5 mr-1" />
                                    Edit
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 text-xs text-red-500 hover:text-red-600"
                                    onClick={() => handleDelete(product)}
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <Card className="w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                {editingProduct ? `Edit Product: ${editingProduct.name}` : 'Create New Product'}
                            </h3>
                            <button type="button" onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-200">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Product Name *
                                    </label>
                                    <Input required value={data.name} onChange={(e) => setData('name', e.target.value)} />
                                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Category *
                                    </label>
                                    <Input required value={data.category} onChange={(e) => setData('category', e.target.value)} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Tagline *
                                </label>
                                <Input required value={data.tagline} onChange={(e) => setData('tagline', e.target.value)} />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Description *
                                </label>
                                <Textarea required rows={3} value={data.description} onChange={(e) => setData('description', e.target.value)} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        External URL (Optional)
                                    </label>
                                    <Input
                                        type="url"
                                        placeholder="https://icard.et"
                                        value={data.external_url}
                                        onChange={(e) => setData('external_url', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Highlight Tags (Comma separated)
                                    </label>
                                    <Input
                                        placeholder="NFC & QR Ready, Cloud Sync"
                                        value={data.highlights_input}
                                        onChange={(e) => setData('highlights_input', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Product Image Upload */}
                            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                                    Product Image
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="w-28 h-20 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 shrink-0">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <Box className="w-6 h-6 text-slate-400" />
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <label className="cursor-pointer">
                                                <input
                                                    ref={fileInputRef}
                                                    type="file"
                                                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                                    onChange={handleFileChange}
                                                    className="hidden"
                                                />
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">
                                                    <UploadCloud className="w-4 h-4 text-brand-500" />
                                                    <span>{imagePreview ? 'Replace Image' : 'Upload Image'}</span>
                                                </span>
                                            </label>
                                            {imagePreview && (
                                                <Button type="button" variant="outline" size="sm" className="h-8 text-xs text-red-500" onClick={handleRemoveImage}>
                                                    Remove
                                                </Button>
                                            )}
                                        </div>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                            PNG, JPG, WebP, or SVG (max 5MB).
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Capabilities / Features */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                                        Product Capabilities
                                    </label>
                                    <Button type="button" variant="outline" size="sm" className="h-7 text-xs" onClick={addFeatureRow}>
                                        <Plus className="w-3 h-3 mr-1" /> Add Capability
                                    </Button>
                                </div>
                                <div className="space-y-2">
                                    {data.features.map((feat, idx) => (
                                        <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                                            <Input
                                                placeholder="Capability title"
                                                className="sm:col-span-4 text-xs"
                                                value={feat.title}
                                                onChange={(e) => updateFeatureRow(idx, 'title', e.target.value)}
                                            />
                                            <Input
                                                placeholder="Short description"
                                                className="sm:col-span-7 text-xs"
                                                value={feat.description}
                                                onChange={(e) => updateFeatureRow(idx, 'description', e.target.value)}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="sm:col-span-1 h-8 w-8 text-red-500"
                                                onClick={() => removeFeatureRow(idx)}
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* SEO Fields */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        SEO Meta Title
                                    </label>
                                    <Input value={data.meta_title} onChange={(e) => setData('meta_title', e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        SEO Meta Description
                                    </label>
                                    <Input value={data.meta_description} onChange={(e) => setData('meta_description', e.target.value)} />
                                </div>
                            </div>

                            {/* Publish & Feature Toggles */}
                            <div className="flex flex-wrap items-center gap-6 pt-1">
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_published}
                                        onChange={(e) => setData('is_published', e.target.checked)}
                                        className="rounded border-slate-300 dark:border-slate-700"
                                    />
                                    <span>Published on Website &amp; Searchable by AI</span>
                                </label>
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="rounded border-slate-300 dark:border-slate-700"
                                    />
                                    <span>Featured on Homepage</span>
                                </label>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" variant="brand" disabled={processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {editingProduct ? 'Save Product' : 'Create Product'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
