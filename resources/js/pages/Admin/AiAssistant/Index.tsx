import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { AiKnowledgeSource, ChatSessionItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Bot,
    MessageSquare,
    BookOpen,
    Settings,
    Plus,
    Edit2,
    Trash2,
    Save,
    X,
    CheckCircle2,
    AlertTriangle,
    User,
    ShieldCheck,
    ExternalLink,
} from 'lucide-react';

interface AiAssistantProps {
    sessions: {
        data: ChatSessionItem[];
        current_page: number;
        last_page: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    knowledgeSources: AiKnowledgeSource[];
    corpusStats: Record<string, number>;
    usageStats: {
        total_sessions: number;
        total_messages: number;
        ai_leads: number;
        error_count: number;
    };
    recentErrors: Array<{
        id: number;
        chat_session_id: number;
        provider: string | null;
        error_message: string | null;
        created_at: string;
    }>;
    diagnostics: {
        enabled: boolean;
        provider: string;
        model: string;
        claude_configured: boolean;
        openai_configured: boolean;
    };
    aiSettings: {
        ai_assistant_enabled: boolean;
        ai_provider: string;
        ai_model: string;
        ai_system_prompt: string;
    };
}

export default function Index({
    sessions,
    knowledgeSources,
    corpusStats,
    usageStats,
    recentErrors,
    diagnostics,
    aiSettings,
}: AiAssistantProps) {
    const [activeTab, setActiveTab] = useState<'conversations' | 'knowledge' | 'settings'>('conversations');
    const [selectedSession, setSelectedSession] = useState<ChatSessionItem | null>(
        sessions?.data?.[0] || null
    );

    // Knowledge Base Modal State
    const [kbModalOpen, setKbModalOpen] = useState(false);
    const [editingKb, setEditingKb] = useState<AiKnowledgeSource | null>(null);

    const kbForm = useForm({
        title: '',
        category: 'company',
        content: '',
        keywords_input: '',
        priority: 5,
        is_approved: true,
        is_active: true,
    });

    // AI Settings Form
    const settingsForm = useForm({
        ai_assistant_enabled: aiSettings.ai_assistant_enabled,
        ai_provider: aiSettings.ai_provider || 'auto',
        ai_model: aiSettings.ai_model || 'claude-3-5-sonnet-20241022',
        ai_system_prompt: aiSettings.ai_system_prompt || '',
    });

    const openNewKb = () => {
        setEditingKb(null);
        kbForm.setData({
            title: '',
            category: 'company',
            content: '',
            keywords_input: '',
            priority: 5,
            is_approved: true,
            is_active: true,
        });
        setKbModalOpen(true);
    };

    const openEditKb = (item: AiKnowledgeSource) => {
        setEditingKb(item);
        kbForm.setData({
            title: item.title,
            category: item.category,
            content: item.content,
            keywords_input: item.keywords ? item.keywords.join(', ') : '',
            priority: item.priority || 5,
            is_approved: Boolean(item.is_approved),
            is_active: Boolean(item.is_active),
        });
        setKbModalOpen(true);
    };

    const handleKbSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingKb) {
            kbForm.put(`/admin/ai-assistant/knowledge/${editingKb.id}`, {
                onSuccess: () => setKbModalOpen(false),
            });
        } else {
            kbForm.post('/admin/ai-assistant/knowledge', {
                onSuccess: () => {
                    setKbModalOpen(false);
                    kbForm.reset();
                },
            });
        }
    };

    const handleDeleteKb = (id: number) => {
        if (confirm('Remove this knowledge source from Sheba AI?')) {
            router.delete(`/admin/ai-assistant/knowledge/${id}`);
        }
    };

    const handleDeleteSession = (id: number) => {
        if (confirm('Delete this chat session transcript?')) {
            router.delete(`/admin/ai-assistant/sessions/${id}`, {
                onSuccess: () => setSelectedSession(null),
            });
        }
    };

    const handleSettingsSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        settingsForm.post('/admin/ai-assistant/settings');
    };

    return (
        <AdminLayout
            title="Sheba AI Business Assistant Center"
            subtitle="Review multi-turn visitor conversations, manage approved RAG knowledge sources, and configure AI behavior."
            action={
                activeTab === 'knowledge' ? (
                    <Button size="sm" onClick={openNewKb}>
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add Knowledge Source
                    </Button>
                ) : undefined
            }
        >
            <Head title="Sheba AI Center - Sheba Admin" />

            {/* Metrics Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="p-4 space-y-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Chat Conversations</span>
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{usageStats.total_sessions}</div>
                </Card>
                <Card className="p-4 space-y-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Total Messages</span>
                    <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{usageStats.total_messages}</div>
                </Card>
                <Card className="p-4 space-y-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">AI Leads Captured</span>
                    <div className="text-2xl font-extrabold text-brand-600 dark:text-brand-400">{usageStats.ai_leads}</div>
                </Card>
                <Card className="p-4 space-y-1">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Provider Errors</span>
                    <div className={`text-2xl font-extrabold ${usageStats.error_count > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {usageStats.error_count}
                    </div>
                </Card>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
                <button
                    type="button"
                    onClick={() => setActiveTab('conversations')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        activeTab === 'conversations'
                            ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)]'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                >
                    <MessageSquare className="w-4 h-4" />
                    <span>Conversations ({sessions.data.length})</span>
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab('knowledge')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        activeTab === 'knowledge'
                            ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)]'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                >
                    <BookOpen className="w-4 h-4" />
                    <span>Approved Knowledge Base ({knowledgeSources.length})</span>
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        activeTab === 'settings'
                            ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)]'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
                    }`}
                >
                    <Settings className="w-4 h-4" />
                    <span>AI Settings &amp; Monitoring</span>
                </button>
            </div>

            {/* TAB 1: CONVERSATIONS */}
            {activeTab === 'conversations' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sessions List */}
                    <div className="lg:col-span-5 space-y-2">
                        {sessions.data.length === 0 ? (
                            <Card className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                                No visitor AI conversations recorded yet.
                            </Card>
                        ) : (
                            sessions.data.map((sess) => (
                                <button
                                    key={sess.id}
                                    type="button"
                                    onClick={() => setSelectedSession(sess)}
                                    className={`w-full text-left p-4 rounded-xl border transition cursor-pointer ${
                                        selectedSession?.id === sess.id
                                            ? 'border-brand-500 bg-brand-500/10'
                                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-brand-500/40'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                                            {sess.visitor_name || `Visitor #${sess.id}`}
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                            {sess.lead_id && (
                                                <Badge variant="success" className="text-[9px]">Lead Captured</Badge>
                                            )}
                                            <Badge variant="outline" className="text-[9px]">
                                                {sess.messages?.length ?? sess.message_count ?? 0} msgs
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                                        {sess.visitor_email || sess.interested_item || sess.messages?.[0]?.message || 'Active conversation'}
                                    </div>
                                    <div className="text-[10px] text-slate-400 mt-1">
                                        Updated {new Date(sess.updated_at).toLocaleString()}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>

                    {/* Selected Transcript */}
                    <div className="lg:col-span-7">
                        {selectedSession ? (
                            <Card className="p-6 space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                                    <div>
                                        <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                            {selectedSession.visitor_name || `Anonymous Visitor #${selectedSession.id}`}
                                        </h3>
                                        <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-3 mt-0.5">
                                            {selectedSession.visitor_email && <span>{selectedSession.visitor_email}</span>}
                                            {selectedSession.visitor_company && <span>{selectedSession.visitor_company}</span>}
                                            {selectedSession.interested_item && (
                                                <span className="text-brand-600 dark:text-brand-400 font-semibold">
                                                    Topic: {selectedSession.interested_item}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {selectedSession.lead_id && (
                                            <Link href="/admin/leads">
                                                <Button variant="outline" size="sm" className="h-7 text-xs">
                                                    View Lead <ExternalLink className="w-3 h-3 ml-1" />
                                                </Button>
                                            </Link>
                                        )}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-7 text-xs text-red-500"
                                            onClick={() => handleDeleteSession(selectedSession.id)}
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                                    {(selectedSession.messages ?? []).map((msg) => (
                                        <div
                                            key={msg.id}
                                            className={`p-3.5 rounded-xl text-xs space-y-1.5 ${
                                                msg.sender_type === 'visitor'
                                                    ? 'bg-brand-500/10 border border-brand-500/20 ml-6'
                                                    : 'bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 mr-6'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                                                <span className="flex items-center gap-1">
                                                    {msg.sender_type === 'visitor' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3 text-brand-500" />}
                                                    {msg.sender_type}
                                                    {msg.provider && <span className="font-mono lowercase text-slate-400">({msg.provider})</span>}
                                                </span>
                                                <span>{new Date(msg.created_at).toLocaleString()}</span>
                                            </div>
                                            <p className="text-slate-800 dark:text-slate-100 whitespace-pre-wrap leading-relaxed">
                                                {msg.message}
                                            </p>
                                            {msg.is_error && msg.error_message && (
                                                <p className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">
                                                    Fallback note: {msg.error_message}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        ) : (
                            <Card className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                                Select a conversation from the left to inspect its full multi-turn transcript.
                            </Card>
                        )}
                    </div>
                </div>
            )}

            {/* TAB 2: APPROVED KNOWLEDGE BASE */}
            {activeTab === 'knowledge' && (
                <div className="space-y-6">
                    {/* Auto-Indexed Public Sources Overview */}
                    <Card className="p-5 space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-brand-500" />
                                <span>Live Public &amp; Approved Database Corpus (Automatically Indexed)</span>
                            </h3>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                Private, admin, financial &amp; unpublished rows are strictly excluded.
                            </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <div className="font-bold text-slate-900 dark:text-white">{corpusStats.active_services} Services</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Active service offerings</div>
                            </div>
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <div className="font-bold text-slate-900 dark:text-white">{corpusStats.published_products} Products</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Published Sheba products</div>
                            </div>
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <div className="font-bold text-slate-900 dark:text-white">{corpusStats.active_faqs} FAQs</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Approved Q&amp;A items</div>
                            </div>
                            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                <div className="font-bold text-slate-900 dark:text-white">{corpusStats.published_announcements} Announcements</div>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">Active announcements</div>
                            </div>
                        </div>
                    </Card>

                    {/* Manual Knowledge Sources */}
                    <div className="space-y-3">
                        {knowledgeSources.map((kb) => (
                            <Card key={kb.id} className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Badge variant="outline" className="text-[10px] capitalize">{kb.category}</Badge>
                                        <Badge variant={kb.is_approved && kb.is_active ? 'success' : 'secondary'} className="text-[10px]">
                                            {kb.is_approved && kb.is_active ? 'Approved & Active' : 'Inactive / Pending'}
                                        </Badge>
                                        <span className="text-[10px] font-mono text-slate-400">Priority: {kb.priority}</span>
                                    </div>
                                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{kb.title}</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{kb.content}</p>
                                    {kb.keywords && kb.keywords.length > 0 && (
                                        <div className="flex flex-wrap gap-1 pt-1">
                                            {kb.keywords.map((kw) => (
                                                <span key={kw} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-400">
                                                    {kw}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <Button variant="outline" size="sm" className="h-8 text-xs" onClick={() => openEditKb(kb)}>
                                        <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
                                    </Button>
                                    <Button variant="outline" size="sm" className="h-8 text-xs text-red-500" onClick={() => handleDeleteKb(kb.id)}>
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* TAB 3: SETTINGS & DIAGNOSTICS */}
            {activeTab === 'settings' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <form onSubmit={handleSettingsSubmit} className="lg:col-span-8 space-y-6">
                        <Card className="p-6 space-y-5">
                            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                    Sheba AI Behavior &amp; Provider Configuration
                                </h3>
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={settingsForm.data.ai_assistant_enabled}
                                        onChange={(e) => settingsForm.setData('ai_assistant_enabled', e.target.checked)}
                                    />
                                    <span>Enable Public Sheba AI</span>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        AI Provider Mode
                                    </label>
                                    <select
                                        className="w-full h-10 px-3 text-sm rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                                        value={settingsForm.data.ai_provider}
                                        onChange={(e) => settingsForm.setData('ai_provider', e.target.value)}
                                    >
                                        <option value="auto">Auto (Configured API Key → Grounded RAG)</option>
                                        <option value="claude">Anthropic Claude + Grounded RAG</option>
                                        <option value="openai">OpenAI + Grounded RAG</option>
                                        <option value="local_rag">Local Grounded Knowledge Engine Only</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Model Identifier
                                    </label>
                                    <Input
                                        value={settingsForm.data.ai_model}
                                        onChange={(e) => settingsForm.setData('ai_model', e.target.value)}
                                        placeholder="claude-3-5-sonnet-20241022 or gpt-4o-mini"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    System Instructions (Persona &amp; Boundaries)
                                </label>
                                <Textarea
                                    rows={5}
                                    value={settingsForm.data.ai_system_prompt}
                                    onChange={(e) => settingsForm.setData('ai_system_prompt', e.target.value)}
                                />
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                                    These instructions guide tone and lead handling. Grounded security boundaries always enforce that private data is never exposed.
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <Button type="submit" variant="brand" disabled={settingsForm.processing}>
                                    <Save className="w-4 h-4 mr-1.5" />
                                    {settingsForm.processing ? 'Saving...' : 'Save AI Configuration'}
                                </Button>
                            </div>
                        </Card>
                    </form>

                    {/* Diagnostics & Secure Env Status */}
                    <div className="lg:col-span-4 space-y-4">
                        <Card className="p-5 space-y-3">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                                Environment Credentials Status
                            </h4>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                API keys remain strictly inside server `.env` and are never transmitted to browsers.
                            </p>
                            <div className="space-y-2 text-xs">
                                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                                    <span className="font-mono">CLAUDE_API_KEY</span>
                                    {diagnostics.claude_configured ? (
                                        <span className="text-emerald-500 font-semibold flex items-center gap-1">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Configured
                                        </span>
                                    ) : (
                                        <span className="text-slate-400">Not set (.env)</span>
                                    )}
                                </div>
                                <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                                    <span className="font-mono">OPENAI_API_KEY</span>
                                    {diagnostics.openai_configured ? (
                                        <span className="text-emerald-500 font-semibold flex items-center gap-1">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Configured
                                        </span>
                                    ) : (
                                        <span className="text-slate-400">Not set (.env)</span>
                                    )}
                                </div>
                            </div>
                        </Card>

                        <Card className="p-5 space-y-3">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                <span>Recent Provider Fallbacks / Errors</span>
                            </h4>
                            {recentErrors.length === 0 ? (
                                <p className="text-xs text-slate-500 dark:text-slate-400">No API errors logged.</p>
                            ) : (
                                <div className="space-y-2 max-h-60 overflow-y-auto text-[11px]">
                                    {recentErrors.map((err) => (
                                        <div key={err.id} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                                            <div className="font-mono text-amber-600 dark:text-amber-400">
                                                Session #{err.chat_session_id} · {err.provider || 'provider'}
                                            </div>
                                            <div className="text-slate-700 dark:text-slate-300 mt-0.5">{err.error_message}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            )}

            {/* KNOWLEDGE BASE MODAL */}
            {kbModalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <Card className="w-full max-w-lg p-6 space-y-4 shadow-2xl">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                {editingKb ? 'Edit Knowledge Source' : 'Add Knowledge Source'}
                            </h3>
                            <button type="button" onClick={() => setKbModalOpen(false)}>
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleKbSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Title *
                                </label>
                                <Input required value={kbForm.data.title} onChange={(e) => kbForm.setData('title', e.target.value)} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Category *
                                    </label>
                                    <Input required value={kbForm.data.category} onChange={(e) => kbForm.setData('category', e.target.value)} />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                        Priority (0-100)
                                    </label>
                                    <Input
                                        type="number"
                                        min={0}
                                        max={100}
                                        value={kbForm.data.priority}
                                        onChange={(e) => kbForm.setData('priority', Number(e.target.value))}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Approved Knowledge Content *
                                </label>
                                <Textarea required rows={5} value={kbForm.data.content} onChange={(e) => kbForm.setData('content', e.target.value)} />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                                    Search Keywords (Comma separated)
                                </label>
                                <Input
                                    placeholder="odoo, erp, support, onboarding"
                                    value={kbForm.data.keywords_input}
                                    onChange={(e) => kbForm.setData('keywords_input', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center gap-6">
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={kbForm.data.is_approved}
                                        onChange={(e) => kbForm.setData('is_approved', e.target.checked)}
                                    />
                                    <span>Approved for Public AI</span>
                                </label>
                                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={kbForm.data.is_active}
                                        onChange={(e) => kbForm.setData('is_active', e.target.checked)}
                                    />
                                    <span>Active</span>
                                </label>
                            </div>

                            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                                <Button type="button" variant="outline" onClick={() => setKbModalOpen(false)}>Cancel</Button>
                                <Button type="submit" variant="brand" disabled={kbForm.processing}>
                                    <Save className="w-4 h-4 mr-1.5" /> Save Source
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}

