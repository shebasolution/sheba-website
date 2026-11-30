import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageProps } from '@/types';
import { cn } from '@/lib/utils';
import axios from 'axios';
import {
    Bot,
    X,
    Send,
    User,
    RotateCcw,
    CheckCircle2,
    FileText,
    ShieldCheck,
    AlertCircle,
    ArrowUpRight,
    Sparkles,
} from 'lucide-react';

interface ChatSource {
    title: string;
    url?: string | null;
    source_type?: string;
}

interface ChatMessage {
    id?: number | string;
    sender: 'visitor' | 'bot';
    text: string;
    sources?: ChatSource[];
    created_at?: string;
    isError?: boolean;
}

const STORAGE_KEY = 'sheba_ai_session_token';

const WELCOME_MESSAGE: ChatMessage = {
    id: 'welcome',
    sender: 'bot',
    text: "Hello! I'm Sheba AI, your Sheba Solutions business assistant. Ask me about our custom software development, ERP & Odoo implementation, AI automation, or our products like Sheba Card / iCard.et, Sheba Pharmacy, and Sheba School.",
    created_at: new Date().toISOString(),
};

const SUGGESTED_QUESTIONS = [
    'What does Sheba Solutions do?',
    'Tell me about ERP & Odoo implementation',
    'Tell me about Sheba Card / iCard.et',
    'Can you develop a custom system for my company?',
];

export function AiChatWidget() {
    const { company, navigation } = usePage<PageProps>().props;
    const aiEnabled = company?.ai_enabled !== false;

    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [restoring, setRestoring] = useState(false);
    const [sessionToken, setSessionToken] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);

    // Lead capture state
    const [showLeadPrompt, setShowLeadPrompt] = useState(false);
    const [showLeadForm, setShowLeadForm] = useState(false);
    const [leadCaptured, setLeadCaptured] = useState(false);
    const [leadSubmitting, setLeadSubmitting] = useState(false);
    const [leadError, setLeadError] = useState<string | null>(null);

    const [leadForm, setLeadForm] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        interested_item: '',
        project_description: '',
        consent_given: false,
    });

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen, showLeadForm, loading, scrollToBottom]);

    // Restore persisted session from localStorage
    useEffect(() => {
        if (!aiEnabled || typeof window === 'undefined') return;

        const savedToken = localStorage.getItem(STORAGE_KEY);
        if (savedToken) {
            setSessionToken(savedToken);
            setRestoring(true);
            axios
                .get(`/api/chat/session/${encodeURIComponent(savedToken)}`)
                .then((res) => {
                    if (res.data?.found && Array.isArray(res.data.messages) && res.data.messages.length > 0) {
                        setMessages([WELCOME_MESSAGE, ...res.data.messages]);
                        if (res.data.lead_captured) {
                            setLeadCaptured(true);
                        }
                        if (res.data.suggested_topic) {
                            setLeadForm((prev) => ({
                                ...prev,
                                interested_item: prev.interested_item || res.data.suggested_topic,
                            }));
                        }
                    }
                })
                .catch(() => {
                    // Keep fresh session if restore fails
                })
                .finally(() => setRestoring(false));
        }
    }, [aiEnabled]);

    // Listen to navbar / CTA open events
    useEffect(() => {
        const handleOpenEvent = (e: Event) => {
            const custom = e as CustomEvent<{ prefill?: string }>;
            setIsOpen(true);
            if (custom.detail?.prefill) {
                setInput(custom.detail.prefill);
            }
        };

        window.addEventListener('sheba:open-ai-chat', handleOpenEvent);
        return () => window.removeEventListener('sheba:open-ai-chat', handleOpenEvent);
    }, []);

    if (!aiEnabled) {
        return null;
    }

    const formatTime = (iso?: string) => {
        if (!iso) return '';
        try {
            return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch {
            return '';
        }
    };

    const sendMessage = async (textToSend: string) => {
        const trimmed = textToSend.trim();
        if (!trimmed || loading) return;

        setInput('');
        const visitorMsg: ChatMessage = {
            id: `v-${Date.now()}`,
            sender: 'visitor',
            text: trimmed,
            created_at: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, visitorMsg]);
        setLoading(true);

        try {
            const res = await axios.post('/api/chat/message', {
                message: trimmed,
                session_token: sessionToken || undefined,
            });

            if (res.data?.session_token) {
                setSessionToken(res.data.session_token);
                localStorage.setItem(STORAGE_KEY, res.data.session_token);
            }

            const botMsg: ChatMessage = {
                id: `b-${Date.now()}`,
                sender: 'bot',
                text: res.data.reply,
                sources: res.data.sources || [],
                created_at: res.data.created_at || new Date().toISOString(),
            };
            setMessages((prev) => [...prev, botMsg]);

            if (res.data.suggested_topic) {
                setLeadForm((prev) => ({
                    ...prev,
                    interested_item: prev.interested_item || res.data.suggested_topic,
                }));
            }

            if (res.data.show_lead_capture && !leadCaptured) {
                setShowLeadPrompt(true);
            }
        } catch (err: any) {
            const serverMsg =
                err?.response?.status === 429
                    ? 'You have sent several messages quickly. Please wait a moment before trying again, or reach us directly on our Contact page.'
                    : err?.response?.data?.message ||
                      'Sheba AI is temporarily unavailable. You can still submit an inquiry via our Contact Us page and our team will respond promptly.';

            setMessages((prev) => [
                ...prev,
                {
                    id: `err-${Date.now()}`,
                    sender: 'bot',
                    text: serverMsg,
                    created_at: new Date().toISOString(),
                    isError: true,
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendMessage(input);
    };

    const handleNewConversation = () => {
        localStorage.removeItem(STORAGE_KEY);
        setSessionToken(null);
        setMessages([{ ...WELCOME_MESSAGE, created_at: new Date().toISOString() }]);
        setShowLeadPrompt(false);
        setShowLeadForm(false);
        setLeadCaptured(false);
        setLeadError(null);
    };

    const handleLeadSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLeadError(null);

        if (!leadForm.consent_given) {
            setLeadError('Please confirm consent before submitting your contact details.');
            return;
        }

        setLeadSubmitting(true);
        try {
            const res = await axios.post('/api/chat/lead', {
                session_token: sessionToken || undefined,
                name: leadForm.name,
                company: leadForm.company || undefined,
                email: leadForm.email,
                phone: leadForm.phone || undefined,
                interested_item: leadForm.interested_item || undefined,
                project_description: leadForm.project_description,
                consent_given: leadForm.consent_given,
            });

            if (res.data?.session_token) {
                setSessionToken(res.data.session_token);
                localStorage.setItem(STORAGE_KEY, res.data.session_token);
            }

            setLeadCaptured(true);
            setShowLeadForm(false);
            setShowLeadPrompt(false);
            setMessages((prev) => [
                ...prev,
                {
                    id: `lead-ok-${Date.now()}`,
                    sender: 'bot',
                    text: res.data.confirmation_message || 'Thank you! Your inquiry has been received by our team.',
                    created_at: res.data.created_at || new Date().toISOString(),
                },
            ]);
        } catch (err: any) {
            const firstErr =
                err?.response?.data?.message ||
                'Could not submit your inquiry. Please verify your email and required fields.';
            setLeadError(firstErr);
        } finally {
            setLeadSubmitting(false);
        }
    };

    const availableTopics = [
        ...(navigation?.services ?? []).map((s) => s.name),
        ...(navigation?.products ?? []).map((p) => p.name),
        'General Software Consultation',
    ];

    return (
        <div className="fixed bottom-20 lg:bottom-6 right-20 z-40">
            {/* Floating Launcher */}
            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 px-4 py-3 rounded-full bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer"
                    aria-label="Chat with Sheba AI"
                >
                    <Bot className="h-5 w-5" />
                    <span className="text-xs tracking-wide hidden sm:inline">Chat with Sheba AI</span>
                    <span className="text-xs sm:hidden">Sheba AI</span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-label="Sheba AI Assistant"
                    className="fixed inset-2 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[410px] sm:h-[600px] sm:max-h-[85vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a0f1d] shadow-2xl z-50 overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3.5 bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shrink-0">
                        <div className="flex items-center gap-2.5">
                            <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center">
                                <Bot className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <h4 className="font-display font-bold text-sm leading-tight">
                                        Sheba AI
                                    </h4>
                                    <span className="h-2 w-2 rounded-full bg-emerald-300" title="Online" />
                                </div>
                                <span className="text-[11px] opacity-85 block">
                                    Sheba Solutions Business Assistant
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={handleNewConversation}
                                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                                title="Start new conversation"
                                aria-label="Start new conversation"
                            >
                                <RotateCcw className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                                title="Close chat"
                                aria-label="Close chat"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs bg-slate-50/50 dark:bg-[#070b16]">
                        {restoring && (
                            <div className="text-center text-[11px] text-slate-500 dark:text-slate-400 py-2">
                                Restoring your conversation...
                            </div>
                        )}

                        {messages.map((msg, index) => (
                            <div
                                key={msg.id || index}
                                className={cn(
                                    'flex gap-2.5',
                                    msg.sender === 'visitor' ? 'flex-row-reverse' : ''
                                )}
                            >
                                <div
                                    className={cn(
                                        'h-7 w-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                                        msg.sender === 'visitor'
                                            ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)]'
                                            : msg.isError
                                            ? 'bg-red-500/15 text-red-500'
                                            : 'bg-slate-200 dark:bg-slate-800 text-brand-600 dark:text-brand-400'
                                    )}
                                >
                                    {msg.sender === 'visitor' ? (
                                        <User className="h-3.5 w-3.5" />
                                    ) : msg.isError ? (
                                        <AlertCircle className="h-3.5 w-3.5" />
                                    ) : (
                                        <Bot className="h-3.5 w-3.5" />
                                    )}
                                </div>

                                <div className={cn('max-w-[82%] space-y-1', msg.sender === 'visitor' ? 'items-end flex flex-col' : '')}>
                                    <div
                                        className={cn(
                                            'p-3 rounded-2xl leading-relaxed shadow-xs',
                                            msg.sender === 'visitor'
                                                ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] rounded-tr-xs'
                                                : msg.isError
                                                ? 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 rounded-tl-xs'
                                                : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800 rounded-tl-xs'
                                        )}
                                    >
                                        <p className="whitespace-pre-wrap">{msg.text}</p>

                                        {/* Grounded Source Links */}
                                        {msg.sources && msg.sources.length > 0 && (
                                            <div className="mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap gap-1.5">
                                                {msg.sources
                                                    .filter((s) => Boolean(s.url))
                                                    .map((src, sIdx) => (
                                                        <Link
                                                            key={sIdx}
                                                            href={src.url!}
                                                            onClick={() => setIsOpen(false)}
                                                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-brand-600 dark:text-brand-400 hover:underline"
                                                        >
                                                            <FileText className="h-2.5 w-2.5" />
                                                            <span>{src.title}</span>
                                                            <ArrowUpRight className="h-2.5 w-2.5" />
                                                        </Link>
                                                    ))}
                                            </div>
                                        )}
                                    </div>

                                    {msg.created_at && (
                                        <span className="text-[10px] text-slate-400 dark:text-slate-500 px-1">
                                            {formatTime(msg.created_at)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Suggested Questions on fresh conversation */}
                        {messages.length <= 1 && !loading && (
                            <div className="pt-1 space-y-2">
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block px-1">
                                    Suggested Questions
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {SUGGESTED_QUESTIONS.map((q) => (
                                        <button
                                            key={q}
                                            type="button"
                                            onClick={() => sendMessage(q)}
                                            className="text-left px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 text-slate-700 dark:text-slate-200 text-[11px] font-medium transition-colors cursor-pointer"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Typing Indicator */}
                        {loading && (
                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs pl-9">
                                <div className="px-3 py-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:-0.3s]" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:-0.15s]" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-bounce" />
                                    <span className="ml-1 text-[11px]">Thinking...</span>
                                </div>
                            </div>
                        )}

                        {/* Inline Consent-Gated Lead Capture Card */}
                        {showLeadForm && !leadCaptured && (
                            <form
                                onSubmit={handleLeadSubmit}
                                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-brand-500/30 shadow-md space-y-3"
                            >
                                <div className="flex items-center justify-between">
                                    <h5 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                                        <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                                        <span>Share Your Project Requirements</span>
                                    </h5>
                                    <button
                                        type="button"
                                        onClick={() => setShowLeadForm(false)}
                                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>

                                {leadError && (
                                    <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/30 text-[11px] text-red-600 dark:text-red-400">
                                        {leadError}
                                    </div>
                                )}

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <Input
                                        required
                                        placeholder="Full name *"
                                        className="h-8 text-xs"
                                        value={leadForm.name}
                                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                                    />
                                    <Input
                                        placeholder="Company name"
                                        className="h-8 text-xs"
                                        value={leadForm.company}
                                        onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                                    />
                                    <Input
                                        required
                                        type="email"
                                        placeholder="Email address *"
                                        className="h-8 text-xs"
                                        value={leadForm.email}
                                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                                    />
                                    <Input
                                        placeholder="Phone number"
                                        className="h-8 text-xs"
                                        value={leadForm.phone}
                                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                                    />
                                </div>

                                <select
                                    className="w-full h-8 px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                                    value={leadForm.interested_item}
                                    onChange={(e) => setLeadForm({ ...leadForm, interested_item: e.target.value })}
                                >
                                    <option value="">Interested service or product...</option>
                                    {availableTopics.map((topic) => (
                                        <option key={topic} value={topic}>
                                            {topic}
                                        </option>
                                    ))}
                                </select>

                                <Textarea
                                    required
                                    rows={2}
                                    placeholder="Brief project or requirement description *"
                                    className="text-xs min-h-[56px]"
                                    value={leadForm.project_description}
                                    onChange={(e) => setLeadForm({ ...leadForm, project_description: e.target.value })}
                                />

                                <label className="flex items-start gap-2 text-[10px] text-slate-600 dark:text-slate-400 cursor-pointer leading-relaxed">
                                    <input
                                        type="checkbox"
                                        required
                                        checked={leadForm.consent_given}
                                        onChange={(e) => setLeadForm({ ...leadForm, consent_given: e.target.checked })}
                                        className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-brand-600"
                                    />
                                    <span>
                                        <strong>Privacy Notice:</strong> I consent to Sheba Solutions storing my contact details and conversation inquiry solely to follow up on this consultation request in accordance with our{' '}
                                        <Link href="/privacy" className="text-brand-600 dark:text-brand-400 underline">
                                            Privacy Policy
                                        </Link>.
                                    </span>
                                </label>

                                <Button type="submit" variant="brand" size="sm" className="w-full" disabled={leadSubmitting}>
                                    <ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
                                    {leadSubmitting ? 'Submitting...' : 'Submit Consultation Request'}
                                </Button>
                            </form>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Natural Offer Bar to Open Lead Capture */}
                    {!showLeadForm && !leadCaptured && (
                        <div className="px-4 py-2 bg-white dark:bg-[#0a0f1d] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                            <span className="text-slate-600 dark:text-slate-400 truncate">
                                {showLeadPrompt ? 'Ready to discuss your project with our team?' : 'Want a personalized consultation?'}
                            </span>
                            <button
                                type="button"
                                onClick={() => setShowLeadForm(true)}
                                className="shrink-0 px-2.5 py-1 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold hover:bg-brand-500/20 transition-colors cursor-pointer"
                            >
                                Share Project Details
                            </button>
                        </div>
                    )}

                    {leadCaptured && (
                        <div className="px-4 py-2 bg-emerald-500/10 border-t border-emerald-500/20 flex items-center gap-2 text-[11px] text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            <span>Consultation inquiry recorded. Feel free to keep asking questions.</span>
                        </div>
                    )}

                    {/* Input Footer */}
                    <form
                        onSubmit={handleFormSubmit}
                        className="p-3 bg-white dark:bg-[#0a0f1d] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
                    >
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about services, ERP, AI, or products..."
                            className="text-xs h-9"
                            disabled={loading}
                        />
                        <Button
                            type="submit"
                            variant="brand"
                            size="icon"
                            className="h-9 w-9 shrink-0"
                            disabled={loading || !input.trim()}
                            aria-label="Send message"
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            )}
        </div>
    );
}
