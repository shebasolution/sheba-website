import React from 'react';
import { cn } from '@/lib/utils';
import { Lock, ShieldCheck } from 'lucide-react';

interface DeviceMockupProps {
    title: string;
    url?: string;
    type?: 'browser' | 'mobile';
    children?: React.ReactNode;
    className?: string;
}

export function DeviceMockup({ title, url = 'shebasolution.com', children, className }: DeviceMockupProps) {
    return (
        <div
            aria-label={title}
            className={cn(
                'rounded-2xl border border-brand-500/20 dark:border-slate-800 bg-white/95 dark:bg-[#091121] shadow-md overflow-hidden',
                className
            )}
        >
            {/* Unified Showcase Top Chrome */}
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-100/85 dark:bg-slate-900/90 border-b border-brand-500/15 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/90 dark:bg-slate-950/85 border border-slate-200/80 dark:border-slate-800 max-w-[220px] w-full text-slate-500 dark:text-slate-400 font-mono text-[10px]">
                    <Lock className="h-2.5 w-2.5 text-brand-500 shrink-0" />
                    <span className="truncate">{url}</span>
                </div>

                <div className="flex items-center shrink-0">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
                </div>
            </div>

            {/* Viewport Canvas */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-950">
                {children}
            </div>
        </div>
    );
}
