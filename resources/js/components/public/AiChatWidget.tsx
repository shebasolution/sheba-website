import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import axios from 'axios';
import {
    Bot,
    X,
    Send,
    MessageCircle,
    Sparkles,
    User,
    Loader2,
    ExternalLink,
} from 'lucide-react';

interface ChatMessage {
    sender: 'visitor' | 'bot';
    text: string;
    whatsappUrl?: string;
}

export function AiChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [sessionToken, setSessionToken] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState('');
    const [hasProvidedEmail, setHasProvidedEmail] = useState(false);

    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            sender: 'bot',
            text: 'Hello! I am Sheba AI, your intelligent systems consultant. How can I assist you with custom ERPs, software architecture, or Agentic AI solutions today?',
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg = input.trim();
        setInput('');

        // Optimistically add visitor message
        setMessages((prev) => [...prev, { sender: 'visitor', text: userMsg }]);
        setLoading(true);

        try {
            const res = await axios.post('/api/chat/message', {
                message: userMsg,
                session_token: sessionToken,
                visitor_email: userEmail || undefined,
            });

            if (res.data.session_token) {
                setSessionToken(res.data.session_token);
            }

            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: res.data.reply,
                    whatsappUrl: res.data.whatsapp_url,
                },
            ]);
        } catch (error: any) {
            setMessages((prev) => [
                ...prev,
                {
                    sender: 'bot',
                    text: "I'm temporarily experiencing high traffic. Would you like to connect directly with our engineering team on WhatsApp?",
                    whatsappUrl: 'https://wa.me/251911000000?text=Hello%20Sheba%20Solutions,%20I%20would%20like%20to%20discuss%20a%20project.',
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-20 lg:bottom-6 right-20 lg:right-24 z-40">
            {/* Trigger Button */}
            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-[var(--brand-foreground,#ffffff)] font-bold shadow-xl shadow-[var(--brand-glow)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                    aria-label="Open AI Assistant"
                >
                    <Bot className="h-5 w-5" />
                    <span className="text-xs tracking-wide">Ask Sheba AI</span>
                    <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                </button>
            )}

            {/* Chat Box Dialog */}
            {isOpen && (
                <div className="fixed inset-x-4 bottom-20 sm:bottom-6 sm:right-6 sm:left-auto sm:w-[380px] h-[520px] max-h-[80vh] flex flex-col rounded-3xl border border-slate-200/90 dark:border-amber-500/30 bg-white dark:bg-[#0a0f1d] shadow-2xl backdrop-blur-2xl z-50 overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-500 to-amber-600 text-[var(--brand-foreground,#ffffff)]">
                        <div className="flex items-center gap-2.5">
                            <div className="h-9 w-9 rounded-full bg-black/20 text-[var(--brand-foreground,#ffffff)] flex items-center justify-center font-bold">
                                <Sparkles className="h-5 w-5" />
                            </div>
                            <div>
                                <h4 className="font-display font-bold text-sm leading-tight text-[var(--brand-foreground,#ffffff)]">
                                    Sheba AI Assistant
                                </h4>
                                <span className="text-[10px] text-white/80 font-medium">
                                    Powered by Claude & Sheba Engineering
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="p-1 rounded-full hover:bg-black/20 text-[var(--brand-foreground,#ffffff)] transition-colors cursor-pointer"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={cn(
                                    'flex gap-2 max-w-[85%]',
                                    msg.sender === 'visitor' ? 'ml-auto flex-row-reverse' : ''
                                )}
                            >
                                <div
                                    className={cn(
                                        'h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-[10px]',
                                        msg.sender === 'visitor'
                                            ? 'bg-amber-500 text-slate-950 font-bold'
                                            : 'bg-slate-200 dark:bg-slate-800 text-amber-500'
                                    )}
                                >
                                    {msg.sender === 'visitor' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                                </div>
                                <div
                                    className={cn(
                                        'p-3 rounded-2xl leading-relaxed',
                                        msg.sender === 'visitor'
                                            ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-xs'
                                            : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800 rounded-tl-xs'
                                    )}
                                >
                                    <p className="whitespace-pre-wrap">{msg.text}</p>

                                    {/* Human Handoff Action */}
                                    {msg.whatsappUrl && (
                                        <a
                                            href={msg.whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold hover:bg-emerald-500 hover:text-white transition-colors text-[11px]"
                                        >
                                            <MessageCircle className="h-3.5 w-3.5" />
                                            Continue on WhatsApp <ExternalLink className="h-3 w-3" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex items-center gap-2 text-slate-400 text-xs italic">
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-500" />
                                <span>Sheba AI is analyzing...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Email Capture Prompt (Lead generation banner) */}
                    {!hasProvidedEmail && (
                        <div className="px-4 py-2 bg-amber-500/10 border-t border-amber-500/20 flex items-center justify-between text-[11px]">
                            <span className="text-slate-600 dark:text-slate-400">Want our team to email you specs?</span>
                            <input
                                type="email"
                                placeholder="Your email..."
                                value={userEmail}
                                onChange={(e) => setUserEmail(e.target.value)}
                                onBlur={() => {
                                    if (userEmail.includes('@')) setHasProvidedEmail(true);
                                }}
                                className="h-6 w-32 px-2 text-[10px] rounded border border-amber-500/30 bg-white dark:bg-slate-950 dark:text-white"
                            />
                        </div>
                    )}

                    {/* Input Footer */}
                    <form onSubmit={handleSend} className="p-3 bg-white dark:bg-[#0a0f1d] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about ERP, AI, pricing..."
                            className="text-xs h-9"
                            disabled={loading}
                        />
                        <Button type="submit" variant="gold" size="icon" className="h-9 w-9 shrink-0" disabled={loading || !input.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </div>
            )}
        </div>
    );
}
