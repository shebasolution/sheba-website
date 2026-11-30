import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { PageBlock, PageItem, MenuType, MenuItemType } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
    DataTable,
    TableBody,
    TableCell,
    TableEmptyState,
    TableHead,
    TableHeadCell,
    TableRow,
} from '@/components/ui/table';
import { toUrl } from '@/lib/url';
import {
    Save,
    Layers,
    Globe,
    Compass,
    Plus,
    Trash2,
    Edit3,
    ExternalLink,
    CheckCircle2,
    XCircle,
    X,
    FileText,
    Menu as MenuIcon,
    ArrowUpDown,
    Shield,
    Sparkles,
} from 'lucide-react';

interface PagesIndexProps {
    blocks?: PageBlock[];
    pages?: PageItem[];
    menus?: MenuType[];
}

export default function Index({ blocks = [], pages = [], menus = [] }: PagesIndexProps) {
    const safeBlocks = blocks ?? [];
    const safePages = pages ?? [];
    const safeMenus = menus ?? [];

    const [activeTab, setActiveTab] = useState<'pages' | 'menus' | 'blocks'>('pages');

    // ----------------------------------------------------
    // TAB 1: PAGES MANAGEMENT STATE & FORMS
    // ----------------------------------------------------
    const [pageModalOpen, setPageModalOpen] = useState(false);
    const [editingPage, setEditingPage] = useState<PageItem | null>(null);

    const pageForm = useForm({
        title: '',
        slug: '',
        subtitle: '',
        content: '',
        layout: 'default',
        meta_title: '',
        meta_description: '',
        is_published: true,
        sort_order: 0,
    });

    const openCreatePageModal = () => {
        setEditingPage(null);
        pageForm.reset();
        pageForm.setData({
            title: '',
            slug: '',
            subtitle: '',
            content: '',
            layout: 'default',
            meta_title: '',
            meta_description: '',
            is_published: true,
            sort_order: safePages.length + 1,
        });
        setPageModalOpen(true);
    };

    const openEditPageModal = (page: PageItem) => {
        setEditingPage(page);
        pageForm.setData({
            title: page.title || '',
            slug: page.slug || '',
            subtitle: page.subtitle || '',
            content: page.content || '',
            layout: page.layout || 'default',
            meta_title: page.meta_title || '',
            meta_description: page.meta_description || '',
            is_published: page.is_published,
            sort_order: page.sort_order || 0,
        });
        setPageModalOpen(true);
    };

    const handlePageSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingPage) {
            pageForm.put(`/admin/pages/page/${editingPage.id}`, {
                onSuccess: () => {
                    setPageModalOpen(false);
                    setEditingPage(null);
                },
            });
        } else {
            pageForm.post('/admin/pages', {
                onSuccess: () => {
                    setPageModalOpen(false);
                    pageForm.reset();
                },
            });
        }
    };

    const handleDeletePage = (page: PageItem) => {
        if (page.is_system) {
            alert('Core system pages are required for site routing and cannot be deleted.');
            return;
        }
        if (confirm(`Are you sure you want to delete the page "${page.title}"?`)) {
            router.delete(`/admin/pages/page/${page.id}`);
        }
    };

    // ----------------------------------------------------
    // TAB 2: MENU MANAGEMENT STATE & FORMS
    // ----------------------------------------------------
    const [selectedMenuId, setSelectedMenuId] = useState<number>(
        safeMenus.length > 0 ? safeMenus[0].id : 1
    );
    const [menuItemModalOpen, setMenuItemModalOpen] = useState(false);
    const [editingMenuItem, setEditingMenuItem] = useState<MenuItemType | null>(null);

    const activeMenu = safeMenus.find((m) => m.id === selectedMenuId) || safeMenus[0];

    const menuItemForm = useForm({
        label: '',
        url: '',
        target: '_self',
        badge: '',
        sort_order: 0,
        is_active: true,
    });

    const openCreateMenuItemModal = () => {
        setEditingMenuItem(null);
        menuItemForm.reset();
        menuItemForm.setData({
            label: '',
            url: '',
            target: '_self',
            badge: '',
            sort_order: (activeMenu?.items?.length ?? 0) + 1,
            is_active: true,
        });
        setMenuItemModalOpen(true);
    };

    const openEditMenuItemModal = (item: MenuItemType) => {
        setEditingMenuItem(item);
        menuItemForm.setData({
            label: item.label || '',
            url: item.url || '',
            target: item.target || '_self',
            badge: item.badge || '',
            sort_order: item.sort_order || 0,
            is_active: item.is_active,
        });
        setMenuItemModalOpen(true);
    };

    const handleMenuItemSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingMenuItem) {
            menuItemForm.put(`/admin/menus/items/${editingMenuItem.id}`, {
                onSuccess: () => {
                    setMenuItemModalOpen(false);
                    setEditingMenuItem(null);
                },
            });
        } else if (activeMenu) {
            menuItemForm.post(`/admin/menus/${activeMenu.id}/items`, {
                onSuccess: () => {
                    setMenuItemModalOpen(false);
                    menuItemForm.reset();
                },
            });
        }
    };

    const handleDeleteMenuItem = (item: MenuItemType) => {
        if (confirm(`Remove "${item.label}" from this navigation menu?`)) {
            router.delete(`/admin/menus/items/${item.id}`);
        }
    };

    // ----------------------------------------------------
    // TAB 3: PAGE BLOCKS CMS STATE
    // ----------------------------------------------------
    const [editingBlocks, setEditingBlocks] = useState<Record<number, any>>(() => {
        const initial: Record<number, any> = {};
        safeBlocks.forEach((b) => {
            if (b && b.content) {
                initial[b.id] = JSON.parse(JSON.stringify(b.content));
            }
        });
        return initial;
    });

    const [savingBlockId, setSavingBlockId] = useState<number | null>(null);

    const handleBlockFieldChange = (blockId: number, field: string, val: any) => {
        setEditingBlocks((prev) => ({
            ...prev,
            [blockId]: {
                ...(prev[blockId] ?? {}),
                [field]: val,
            },
        }));
    };

    const handleSaveBlock = (block: PageBlock) => {
        setSavingBlockId(block.id);
        router.put(
            `/admin/pages/blocks/${block.id}`,
            { content: editingBlocks[block.id] },
            {
                onSuccess: () => setSavingBlockId(null),
                onError: () => setSavingBlockId(null),
            }
        );
    };

    return (
        <AdminLayout
            title="Pages, Navigation Menus & Visual CMS"
            subtitle="Manage website pages, configure header & footer navigation links, and edit live homepage content blocks."
            action={
                activeTab === 'pages' ? (
                    <Button onClick={openCreatePageModal} size="sm">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Create Page
                    </Button>
                ) : activeTab === 'menus' ? (
                    <Button onClick={openCreateMenuItemModal} size="sm">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add Navigation Link
                    </Button>
                ) : undefined
            }
        >
            <Head title="Pages & Menus Management - Sheba Admin" />

            {/* Sub-Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 mb-6 overflow-x-auto">
                <button
                    onClick={() => setActiveTab('pages')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        activeTab === 'pages'
                            ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                    <FileText className="w-4 h-4" />
                    <span>Website Pages</span>
                    <Badge variant="outline" className="ml-1 text-[10px] px-1.5 py-0 border-current">
                        {safePages.length}
                    </Badge>
                </button>

                <button
                    onClick={() => setActiveTab('menus')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        activeTab === 'menus'
                            ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                    <MenuIcon className="w-4 h-4" />
                    <span>Navigation Menus</span>
                    <Badge variant="outline" className="ml-1 text-[10px] px-1.5 py-0 border-current">
                        {safeMenus.length} Menus
                    </Badge>
                </button>

                <button
                    onClick={() => setActiveTab('blocks')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        activeTab === 'blocks'
                            ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                    <Layers className="w-4 h-4" />
                    <span>Homepage Section Blocks</span>
                    <Badge variant="outline" className="ml-1 text-[10px] px-1.5 py-0 border-current">
                        {safeBlocks.length}
                    </Badge>
                </button>
            </div>

            {/* ==================================================== */}
            {/* TAB 1: WEBSITE PAGES LIST & CRUD                     */}
            {/* ==================================================== */}
            {activeTab === 'pages' && (
                <div className="space-y-4">
                    <DataTable>
                        <TableHead>
                            <tr>
                                <TableHeadCell>Page Title &amp; Subtitle</TableHeadCell>
                                <TableHeadCell>Route / Slug</TableHeadCell>
                                <TableHeadCell>Type &amp; Layout</TableHeadCell>
                                <TableHeadCell>Status</TableHeadCell>
                                <TableHeadCell>SEO Meta Title</TableHeadCell>
                                <TableHeadCell className="text-right">Actions</TableHeadCell>
                            </tr>
                        </TableHead>
                        <TableBody>
                            {safePages.length > 0 ? (
                                safePages.map((page) => {
                                    const publicUrl = page.slug === 'home' ? '/' : `/${page.slug}`;
                                    return (
                                        <TableRow key={page.id}>
                                            <TableCell>
                                                <div className="font-bold text-slate-900 dark:text-white text-sm">
                                                    {page.title}
                                                </div>
                                                {page.subtitle && (
                                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                                        {page.subtitle}
                                                    </div>
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <code className="text-brand-600 dark:text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-md font-mono text-[11px]">
                                                    {publicUrl}
                                                </code>
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex items-center gap-1.5">
                                                    {page.is_system ? (
                                                        <Badge variant="outline" className="text-[10px] border-blue-500/30 text-blue-600 dark:text-blue-400 font-semibold">
                                                            Core System
                                                        </Badge>
                                                    ) : (
                                                        <Badge variant="success" className="text-[10px] font-semibold">
                                                            Custom Page
                                                        </Badge>
                                                    )}
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 capitalize">
                                                        ({page.layout})
                                                    </span>
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                {page.is_published ? (
                                                    <Badge variant="success" className="inline-flex items-center gap-1 text-[10px]">
                                                        <CheckCircle2 className="w-3 h-3" /> Published
                                                    </Badge>
                                                ) : (
                                                    <Badge variant="outline" className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                                                        <XCircle className="w-3 h-3" /> Draft
                                                    </Badge>
                                                )}
                                            </TableCell>

                                            <TableCell className="text-slate-500 dark:text-slate-400 text-[11px] max-w-xs truncate">
                                                {page.meta_title || 'Default SEO'}
                                            </TableCell>

                                            <TableCell className="text-right">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <a
                                                        href={toUrl(publicUrl)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-1.5 rounded-lg text-slate-400 hover:text-brand-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                                        title="Live Preview"
                                                    >
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </a>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-7 px-2 text-xs"
                                                        onClick={() => openEditPageModal(page)}
                                                    >
                                                        <Edit3 className="w-3.5 h-3.5 mr-1" />
                                                        Edit
                                                    </Button>
                                                    {!page.is_system && (
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-7 px-2 text-xs text-red-500 hover:text-red-600 hover:border-red-500/40"
                                                            onClick={() => handleDeletePage(page)}
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableEmptyState
                                    colSpan={6}
                                    icon={<FileText className="w-5 h-5" />}
                                    title="No pages found"
                                    description="Create custom pages or manage system routes from here."
                                />
                            )}
                        </TableBody>
                    </DataTable>
                </div>
            )}

            {/* ==================================================== */}
            {/* TAB 2: NAVIGATION MENUS MANAGEMENT                   */}
            {/* ==================================================== */}
            {activeTab === 'menus' && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left: Menu Locations List */}
                    <Card className="p-4 space-y-2 lg:col-span-1">
                        <div className="text-[11px] uppercase font-bold text-slate-400 px-2 pb-1 border-b border-slate-200 dark:border-slate-800">
                            Menu Locations
                        </div>
                        {safeMenus.map((menu) => {
                            const isSelected = menu.id === activeMenu?.id;
                            return (
                                <button
                                    key={menu.id}
                                    onClick={() => setSelectedMenuId(menu.id)}
                                    className={`w-full text-left p-3 rounded-xl transition flex flex-col justify-between ${
                                        isSelected
                                            ? 'bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400'
                                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                                    }`}
                                >
                                    <div className="font-bold text-xs">{menu.name}</div>
                                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                                        <span className="font-mono">{menu.location}</span>
                                        <span>{(menu.items?.length ?? 0)} links</span>
                                    </div>
                                </button>
                            );
                        })}
                    </Card>

                    {/* Right: Active Menu Items Editor */}
                    <Card className="p-6 lg:col-span-3 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                            <div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                                    <Compass className="w-5 h-5 text-amber-500" />
                                    {activeMenu?.name || 'Menu Editor'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Target location key: <span className="font-mono text-amber-500 font-bold">{activeMenu?.location}</span>
                                </p>
                            </div>
                            <Button onClick={openCreateMenuItemModal} size="sm">
                                <Plus className="w-4 h-4 mr-1.5" />
                                Add Link
                            </Button>
                        </div>

                        {(!activeMenu?.items || activeMenu.items.length === 0) ? (
                            <div className="text-center py-12 text-slate-400 text-xs">
                                No navigation links configured in this menu location yet. Click "Add Link" to create one.
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {activeMenu.items.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between hover:border-amber-500/40 transition"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                                                {item.sort_order || idx + 1}
                                            </div>
                                            <div>
                                                <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                                                    <span>{item.label}</span>
                                                    {item.badge && (
                                                        <Badge variant="default" className="text-[9px] px-1.5 py-0">
                                                            {item.badge}
                                                        </Badge>
                                                    )}
                                                    {item.target === '_blank' && (
                                                        <span className="text-[10px] text-slate-400 font-mono">(new tab)</span>
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                                                    {item.url}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className={`text-[10px] font-semibold ${item.is_active ? 'text-emerald-500' : 'text-slate-400'}`}>
                                                {item.is_active ? 'Active' : 'Hidden'}
                                            </span>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-7 px-2 text-xs"
                                                onClick={() => openEditMenuItemModal(item)}
                                            >
                                                <Edit3 className="w-3.5 h-3.5" />
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="h-7 px-2 text-xs text-red-500 hover:text-red-600"
                                                onClick={() => handleDeleteMenuItem(item)}
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>
            )}

            {/* ==================================================== */}
            {/* TAB 3: VISUAL PAGE BLOCKS                            */}
            {/* ==================================================== */}
            {activeTab === 'blocks' && (
                <div className="space-y-6 max-w-4xl">
                    {safeBlocks.map((block) => (
                        <Card key={block.id} className="p-6 space-y-4">
                            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                                <div>
                                    <Badge variant="default" className="uppercase text-[10px] tracking-wider">
                                        Page: {block.page_key} // Section: {block.section_key}
                                    </Badge>
                                    <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1 capitalize">
                                        {block.page_key} {block.section_key} Section Block
                                    </h3>
                                </div>
                                <Button
                                    size="sm"
                                    disabled={savingBlockId === block.id}
                                    onClick={() => handleSaveBlock(block)}
                                >
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {savingBlockId === block.id ? 'Saving...' : 'Update Section'}
                                </Button>
                            </div>

                            {/* Key-Value Object (e.g. Hero) */}
                            {block.content && typeof block.content === 'object' && !Array.isArray(block.content) && (
                                <div className="space-y-4">
                                    {Object.keys(block.content).map((key) => (
                                        <div key={key}>
                                            <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                                {key.replace(/_/g, ' ')}
                                            </label>
                                            {key === 'subtitle' || key === 'description' || key === 'trust_text' ? (
                                                <Textarea
                                                    rows={3}
                                                    value={editingBlocks[block.id]?.[key] || ''}
                                                    onChange={(e) =>
                                                        handleBlockFieldChange(block.id, key, e.target.value)
                                                    }
                                                />
                                            ) : (
                                                <Input
                                                    value={editingBlocks[block.id]?.[key] || ''}
                                                    onChange={(e) =>
                                                        handleBlockFieldChange(block.id, key, e.target.value)
                                                    }
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Array of metrics (e.g. Stats) */}
                            {block.content && Array.isArray(block.content) && (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                                            Metrics &amp; Numbers
                                        </label>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => {
                                                const updated = [...(editingBlocks[block.id] || []), { value: '', label: '', suffix: '' }];
                                                setEditingBlocks((prev) => ({
                                                    ...prev,
                                                    [block.id]: updated,
                                                }));
                                            }}
                                        >
                                            <Plus className="w-3.5 h-3.5 mr-1" />
                                            Add Metric
                                        </Button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {(editingBlocks[block.id] || []).map((item: any, idx: number) => (
                                            <div
                                                key={idx}
                                                className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2 relative"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">
                                                        Metric Value
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const updated = (editingBlocks[block.id] || []).filter((_: any, i: number) => i !== idx);
                                                            setEditingBlocks((prev) => ({
                                                                ...prev,
                                                                [block.id]: updated,
                                                            }));
                                                        }}
                                                        className="text-red-500 hover:text-red-600 p-0.5"
                                                        title="Remove metric"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                                <Input
                                                    placeholder="e.g. 45+"
                                                    value={item.value || ''}
                                                    onChange={(e) => {
                                                        const updated = [...(editingBlocks[block.id] || [])];
                                                        updated[idx] = { ...updated[idx], value: e.target.value };
                                                        setEditingBlocks((prev) => ({
                                                            ...prev,
                                                            [block.id]: updated,
                                                        }));
                                                    }}
                                                />
                                                <div>
                                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold">
                                                        Metric Label
                                                    </span>
                                                    <Input
                                                        placeholder="e.g. Enterprise Deployments"
                                                        value={item.label || ''}
                                                        onChange={(e) => {
                                                            const updated = [...(editingBlocks[block.id] || [])];
                                                            updated[idx] = { ...updated[idx], label: e.target.value };
                                                            setEditingBlocks((prev) => ({
                                                                ...prev,
                                                                [block.id]: updated,
                                                            }));
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            {/* ==================================================== */}
            {/* MODAL: CREATE / EDIT PAGE                            */}
            {/* ==================================================== */}
            {pageModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                    <Card className="w-full max-w-xl p-6 space-y-4 shadow-2xl my-8">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-amber-500" />
                                {editingPage ? `Edit Page: ${editingPage.title}` : 'Create Website Page'}
                            </h3>
                            <button onClick={() => setPageModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handlePageSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Page Title *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. Enterprise Solutions"
                                        value={pageForm.data.title}
                                        onChange={(e) => pageForm.setData('title', e.target.value)}
                                    />
                                    {pageForm.errors.title && (
                                        <p className="text-red-500 text-xs mt-1">{pageForm.errors.title}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        URL Slug *
                                    </label>
                                    <Input
                                        required
                                        placeholder="e.g. enterprise-solutions"
                                        value={pageForm.data.slug}
                                        onChange={(e) => pageForm.setData('slug', e.target.value)}
                                    />
                                    {pageForm.errors.slug && (
                                        <p className="text-red-500 text-xs mt-1">{pageForm.errors.slug}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Subtitle / Headline Tagline
                                </label>
                                <Input
                                    placeholder="High-availability platforms built for regional scale."
                                    value={pageForm.data.subtitle}
                                    onChange={(e) => pageForm.setData('subtitle', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Layout Template
                                    </label>
                                    <select
                                        className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                                        value={pageForm.data.layout}
                                        onChange={(e) => pageForm.setData('layout', e.target.value)}
                                    >
                                        <option value="default">Default Page Layout</option>
                                        <option value="landing">Marketing Landing Page</option>
                                        <option value="full_width">Full Width Container</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Sort Order
                                    </label>
                                    <Input
                                        type="number"
                                        value={pageForm.data.sort_order}
                                        onChange={(e) => pageForm.setData('sort_order', Number(e.target.value))}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    SEO Meta Title
                                </label>
                                <Input
                                    placeholder="Custom Title - Sheba Solutions"
                                    value={pageForm.data.meta_title}
                                    onChange={(e) => pageForm.setData('meta_title', e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    SEO Meta Description
                                </label>
                                <Textarea
                                    rows={2}
                                    placeholder="Short description for Google and search engines..."
                                    value={pageForm.data.meta_description}
                                    onChange={(e) => pageForm.setData('meta_description', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                                <input
                                    type="checkbox"
                                    id="page_published"
                                    checked={pageForm.data.is_published}
                                    onChange={(e) => pageForm.setData('is_published', e.target.checked)}
                                    className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                                />
                                <label htmlFor="page_published" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    Publish this page publicly on the website
                                </label>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setPageModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={pageForm.processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {editingPage ? 'Save Changes' : 'Create Page'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}

            {/* ==================================================== */}
            {/* MODAL: CREATE / EDIT MENU ITEM                       */}
            {/* ==================================================== */}
            {menuItemModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-md p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                                <Compass className="w-5 h-5 text-amber-500" />
                                {editingMenuItem ? 'Edit Navigation Link' : `Add Link to ${activeMenu?.name}`}
                            </h3>
                            <button onClick={() => setMenuItemModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleMenuItemSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Navigation Label *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. Services, About Us, Contact"
                                    value={menuItemForm.data.label}
                                    onChange={(e) => menuItemForm.setData('label', e.target.value)}
                                />
                                {menuItemForm.errors.label && (
                                    <p className="text-red-500 text-xs mt-1">{menuItemForm.errors.label}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Target URL or Path *
                                </label>
                                <Input
                                    required
                                    placeholder="e.g. /services, /portfolio, https://..."
                                    value={menuItemForm.data.url}
                                    onChange={(e) => menuItemForm.setData('url', e.target.value)}
                                />
                                {menuItemForm.errors.url && (
                                    <p className="text-red-500 text-xs mt-1">{menuItemForm.errors.url}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Badge Text (Optional)
                                    </label>
                                    <Input
                                        placeholder="e.g. New, Popular"
                                        value={menuItemForm.data.badge}
                                        onChange={(e) => menuItemForm.setData('badge', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Open Behavior
                                    </label>
                                    <select
                                        className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                                        value={menuItemForm.data.target}
                                        onChange={(e) => menuItemForm.setData('target', e.target.value)}
                                    >
                                        <option value="_self">Same Tab (_self)</option>
                                        <option value="_blank">New Tab (_blank)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Display Order
                                    </label>
                                    <Input
                                        type="number"
                                        value={menuItemForm.data.sort_order}
                                        onChange={(e) => menuItemForm.setData('sort_order', Number(e.target.value))}
                                    />
                                </div>

                                <div className="flex items-center gap-2 pt-6">
                                    <input
                                        type="checkbox"
                                        id="item_active"
                                        checked={menuItemForm.data.is_active}
                                        onChange={(e) => menuItemForm.setData('is_active', e.target.checked)}
                                        className="rounded border-slate-300 text-amber-500 focus:ring-amber-500"
                                    />
                                    <label htmlFor="item_active" className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                        Active Link
                                    </label>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={() => setMenuItemModalOpen(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={menuItemForm.processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {editingMenuItem ? 'Save Link' : 'Add Link'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
