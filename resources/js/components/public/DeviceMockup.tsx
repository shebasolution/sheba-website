import React from 'react';
import { cn } from '@/lib/utils';
import { Globe, Lock, ShieldCheck } from 'lucide-react';

interface DeviceMockupProps {
    title: string;
    url?: string;
    type?: 'browser' | 'mobile';
    children?: React.ReactNode;
    className?: string;
}

export function DeviceMockup({ title, url = 'shebasolution.com', type = 'browser', children, className }: DeviceMockupProps) {
    if (type === 'mobile') {
        return (
            <div className={cn('relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-900 border-[8px] rounded-[2.5rem] h-[450px] w-[240px] shadow-2xl', className)}>
                <div className="w-[100px] h-[16px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20" />
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[11px] top-[72px] rounded-s-lg" />
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[11px] top-[124px] rounded-s-lg" />
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[11px] top-[142px] rounded-e-lg" />
                <div className="rounded-[2rem] overflow-hidden w-full h-full bg-slate-50 dark:bg-slate-950 p-3 pt-6 flex flex-col justify-between">
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div className={cn('rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070a10] shadow-2xl overflow-hidden', className)}>
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200/80 dark:border-slate-800 text-xs">
                {/* Traffic lights */}
                <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>

                {/* URL bar */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 max-w-xs w-full text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                    <Lock className="h-2.5 w-2.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{url}</span>
                </div>

                <div className="flex items-center text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
                </div>
            </div>

            {/* Viewport Canvas */}
            <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950">
                {children}
            </div>
        </div>
    );
}
