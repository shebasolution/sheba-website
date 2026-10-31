import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import {
    Search,
    X,
    Layers,
    Code2,
    BrainCircuit,
    Bot,
    Shield,
    BarChart3,
    FolderKanban,
    Mail,
    Sparkles,
    FileText,
    ArrowRight,
} from 'lucide-react';

export function CommandPalette() {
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

    const commands = [
        { title: 'Sheba ERP Systems', category: 'Services', url: '/services/erp-systems', icon: Layers },
        { title: 'Custom Software Solutions', category: 'Services', url: '/services/custom-software-solutions', icon: Code2 },
        { title: 'AI Engineering & RAG', category: 'Services', url: '/services/ai-engineering', icon: BrainCircuit },
        { title: 'Agentic AI Workflows', category: 'Services', url: '/services/agentic-ai-solutions', icon: Bot },
        { title: 'Cyber Security Audits', category: 'Services', url: '/services/cyber-security', icon: Shield },
        { title: 'Data Analytics & BI', category: 'Services', url: '/services/data-analytics', icon: BarChart3 },
        { title: 'Sheba Pharmacy Case Study', category: 'Portfolio', url: '/portfolio/sheba-pharmacy', icon: FolderKanban },
        { title: 'Sheba School Case Study', category: 'Portfolio', url: '/portfolio/sheba-school', icon: FolderKanban },
        { title: 'Sheba Gym Case Study', category: 'Portfolio', url: '/portfolio/sheba-gym', icon: FolderKanban },
        { title: 'Sheba Beauty Salon Case Study', category: 'Portfolio', url: '/portfolio/sheba-beauty-salon', icon: FolderKanban },
        { title: 'Project Cost Estimator', category: 'Tools', url: '/quote', icon: Sparkles },
        { title: 'Insights & Blog', category: 'Resources', url: '/blog', icon: FileText },
        { title: 'Contact Engineering Team', category: 'Company', url: '/contact', icon: Mail },
    ];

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
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-md">
            <div
                className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-amber-500/30 bg-white dark:bg-[#0b0f1d] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Search Input Bar */}
                <div className="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
                    <Search className="h-5 w-5 text-amber-500 shrink-0" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Type a service, case study, or tool..."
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

                {/* Results List */}
                <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                    {filtered.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                            No matching pages found for "{query}". Try "ERP" or "AI".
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
                                        <div className="h-8 w-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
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

                {/* Footer Guide */}
                <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Navigation Shortcut</span>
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
