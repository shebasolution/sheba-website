import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'gold' | 'outline' | 'secondary' | 'success' | 'cyan';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
    const variants = {
        default: 'bg-slate-900 text-slate-50 dark:bg-slate-800 dark:text-slate-100',
        gold: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30',
        cyan: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30',
        secondary: 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
        outline: 'border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200',
        success: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30',
    };

    return (
        <div
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
                variants[variant],
                className
            )}
            {...props}
        />
    );
}

export { Badge };
