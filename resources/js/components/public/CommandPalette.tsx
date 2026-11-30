import React, { useState, useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import {
    Search,
    X,
    Layers,
    Box,
    Mail,
    Bot,
    Users,
    ArrowRight,
    FolderKanban,
} from 'lucide-react';

export function CommandPalette() {
    const { navigation, company } = usePage<PageProps>().props;
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        const handleCustomEvent = () => setIsOpen(true);
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('sheba:open-command-palette', handleCustomEvent);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('sheba:open-command-palette', handleCustomEvent);
        };
    }, []);

    const dynamicServices = (navigation?.services ?? []).map((s) => ({
        title: s.name,
        category: 'Services',
        url: `/services/${s.slug}`,
        icon: Layers,
    }));

    const dynamicProducts = (navigation?.products ?? []).map((p) => ({
        title: p.name,
        category: 'Products',
        url: `/products/${p.slug}`,
        icon: Box,
    }));

    const baseCommands = [
        { title: 'About Us', category: 'Company', url: '/about', icon: Users },
        ...(navigation?.hasPortfolio ? [{ title: 'Portfolio', category: 'Company', url: '/portfolio', icon: FolderKanban }] : []),
        { title: 'Start a Project / Contact Us', category: 'Company', url: '/contact', icon: Mail },
    ];

    const commands = [...dynamicServices, ...dynamicProducts, ...baseCommands];

    const filtered = query.trim()
        ? commands.filter((c) =>
              c.title.toLowerCase().includes(query.toLowerCase()) ||
              c.category.toLowerCase().includes(query.toLowerCase())
          )
        : commands;

    const navigateTo = (url: string) => {
        setIsOpen(false);
        setQuery('');
        router.visit(url);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-md" onClick={() => setIsOpen(false)}>
            <div
                className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f1d] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
                    <Search className="h-5 w-5 text-brand-500 shrink-0" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search services, products, or pages..."
                        className="w-full bg-transparent px-3 py-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                        autoFocus
                    />
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                    {company?.ai_enabled !== false && (
                        <button
                            type="button"
                            onClick={() => {
                                setIsOpen(false);
                                window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'));
                            }}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 text-left transition-colors cursor-pointer group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-lg bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                    <Bot className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                        Chat with Sheba AI
                                    </p>
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                                        Business Assistant
                                    </span>
                                </div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-slate-400" />
                        </button>
                    )}

                    {filtered.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                            No matching pages found for &ldquo;{query}&rdquo;.
                        </div>
                    ) : (
                        filtered.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.url}
                                    type="button"
                                    onClick={() => navigateTo(item.url)}
                                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 text-left transition-colors cursor-pointer group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                {item.title}
                                            </p>
                                            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            );
                        })
                    )}
                </div>

                <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                    <span>Quick Navigation</span>
                    <div className="flex items-center gap-2">
                        <span>Press</span>
                        <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[10px]">ESC</kbd>
                        <span>to close</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
