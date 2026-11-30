import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Phone, Mail, Bot } from 'lucide-react';

export function MobileStickyBar() {
    const { company } = usePage<PageProps>().props;
    const phone = (company?.phone || '+251911000000').replace(/\s+/g, '');
    const aiEnabled = company?.ai_enabled !== false;

    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#070a10]/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 p-2 px-4 shadow-xl">
            <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
                <a
                    href={`tel:${phone}`}
                    className="flex flex-col items-center justify-center py-1.5 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <Phone className="h-4 w-4 text-brand-500 mb-0.5" />
                    <span className="text-[11px] font-semibold">Call Us</span>
                </a>

                <Link
                    href="/contact"
                    className="flex flex-col items-center justify-center py-1.5 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <Mail className="h-4 w-4 text-brand-500 mb-0.5" />
                    <span className="text-[11px] font-semibold">Start Project</span>
                </Link>

                {aiEnabled ? (
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                        className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] font-semibold shadow-sm active:scale-95 transition-all cursor-pointer"
                    >
                        <Bot className="h-4 w-4 mb-0.5" />
                        <span className="text-[11px]">Sheba AI</span>
                    </button>
                ) : (
                    <Link
                        href="/services"
                        className="flex flex-col items-center justify-center py-1.5 rounded-lg bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] font-semibold shadow-sm active:scale-95 transition-all"
                    >
                        <span className="text-[11px]">Services</span>
                    </Link>
                )}
            </div>
        </div>
    );
}
