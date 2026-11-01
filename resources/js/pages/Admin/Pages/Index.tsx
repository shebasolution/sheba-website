import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { PageBlock } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Save, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

interface PageBlocksProps {
    blocks: PageBlock[];
}

export default function Index({ blocks = [] }: PageBlocksProps) {
    const [editingBlocks, setEditingBlocks] = useState<Record<number, any>>(() => {
        const initial: Record<number, any> = {};
        (blocks ?? []).forEach((b) => {
            initial[b.id] = { ...(b?.content ?? {}) };
        });
        return initial;
    });

    const [savingId, setSavingId] = useState<number | null>(null);

    const handleFieldChange = (blockId: number, field: string, val: any) => {
        setEditingBlocks((prev) => ({
            ...prev,
            [blockId]: {
                ...prev[blockId],
                [field]: val,
            },
        }));
    };

    const handleSave = (block: PageBlock) => {
        setSavingId(block.id);
        router.put(
            `/admin/pages/${block.id}`,
            { content: editingBlocks[block.id] },
            {
                onSuccess: () => setSavingId(null),
                onError: () => setSavingId(null),
            }
        );
    };

    return (
        <AdminLayout
            title="Page Blocks & Dynamic CMS"
            subtitle="Edit public landing page hero headlines, stats metrics, and visual callouts without code changes."
        >
            <Head title="Page Blocks - Sheba Admin" />

            <div className="space-y-6 max-w-4xl">
                {(blocks ?? []).map((block) => (
                    <Card key={block.id} className="p-6 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <div>
                                <Badge variant="default" className="uppercase text-[10px] tracking-wider">
                                    Page: {block.page_key} // Section: {block.section_key}
                                </Badge>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1 capitalize">
                                    {block.page_key} {block.section_key} Block
                                </h3>
                            </div>
                            <Button
                                size="sm"
                                disabled={savingId === block.id}
                                onClick={() => handleSave(block)}
                            >
                                <Save className="w-4 h-4 mr-1.5" />
                                {savingId === block.id ? 'Saving...' : 'Update Section'}
                            </Button>
                        </div>

                        {/* If it's a key-value object (like hero) */}
                        {typeof block.content === 'object' && !Array.isArray(block.content) && (
                            <div className="space-y-4">
                                {Object.keys(block.content).map((key) => (
                                    <div key={key}>
                                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                            {key.replace(/_/g, ' ')}
                                        </label>
                                        {key === 'subtitle' || key === 'description' ? (
                                            <Textarea
                                                rows={3}
                                                value={editingBlocks[block.id]?.[key] || ''}
                                                onChange={(e) =>
                                                    handleFieldChange(block.id, key, e.target.value)
                                                }
                                            />
                                        ) : (
                                            <Input
                                                value={editingBlocks[block.id]?.[key] || ''}
                                                onChange={(e) =>
                                                    handleFieldChange(block.id, key, e.target.value)
                                                }
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* If it's an array of stats (like stats block) */}
                        {Array.isArray(block.content) && (
                            <div className="space-y-3">
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                                    Metrics & Values Array
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {editingBlocks[block.id]?.map((item: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-2"
                                        >
                                            <div>
                                                <span className="text-[10px] text-slate-500 uppercase font-bold">
                                                    Metric Value
                                                </span>
                                                <Input
                                                    value={item.value || ''}
                                                    onChange={(e) => {
                                                        const updated = [...editingBlocks[block.id]];
                                                        updated[idx] = { ...updated[idx], value: e.target.value };
                                                        setEditingBlocks((prev) => ({
                                                            ...prev,
                                                            [block.id]: updated,
                                                        }));
                                                    }}
                                                />
                                            </div>
                                            <div>
                                                <span className="text-[10px] text-slate-500 uppercase font-bold">
                                                    Label Description
                                                </span>
                                                <Input
                                                    value={item.label || ''}
                                                    onChange={(e) => {
                                                        const updated = [...editingBlocks[block.id]];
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
        </AdminLayout>
    );
}
