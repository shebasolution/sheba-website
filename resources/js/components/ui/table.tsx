import * as React from 'react';
import { cn } from '@/lib/utils';

interface DataTableProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    footer?: React.ReactNode;
}

export function DataTable({ children, footer, className, ...props }: DataTableProps) {
    return (
        <div
            className={cn(
                'rounded-2xl border border-slate-200/85 dark:border-slate-800/90 bg-white dark:bg-slate-900/75 shadow-sm overflow-hidden',
                className
            )}
            {...props}
        >
            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">{children}</table>
            </div>
            {footer && (
                <div className="px-5 py-3.5 border-t border-slate-200/85 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-wrap items-center justify-between gap-3 text-xs">
                    {footer}
                </div>
            )}
        </div>
    );
}

export function TableHead({
    className,
    ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
    return (
        <thead
            className={cn(
                'border-b border-brand-500/20 bg-gradient-to-r from-brand-500/[0.07] via-slate-50 to-slate-50/90 dark:from-brand-500/[0.14] dark:via-slate-900/95 dark:to-slate-900/90 uppercase font-semibold text-slate-700 dark:text-slate-200 text-[10px] tracking-wider',
                className
            )}
            {...props}
        />
    );
}

export function TableHeadCell({
    className,
    ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
    return <th className={cn('px-5 py-3.5 font-bold whitespace-nowrap', className)} {...props} />;
}

export function TableBody({
    className,
    ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
    return (
        <tbody
            className={cn('divide-y divide-slate-200/80 dark:divide-slate-800/90', className)}
            {...props}
        />
    );
}

export function TableRow({
    className,
    ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
    return (
        <tr
            className={cn(
                'odd:bg-white even:bg-slate-50/45 dark:odd:bg-transparent dark:even:bg-slate-800/[0.18] hover:bg-brand-500/[0.04] dark:hover:bg-brand-500/[0.08] transition-colors',
                className
            )}
            {...props}
        />
    );
}

export function TableCell({
    className,
    ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
    return <td className={cn('px-5 py-3.5 align-middle', className)} {...props} />;
}

interface TableEmptyStateProps {
    colSpan: number;
    icon?: React.ReactNode;
    title: string;
    description?: string;
    action?: React.ReactNode;
}

export function TableEmptyState({
    colSpan,
    icon,
    title,
    description,
    action,
}: TableEmptyStateProps) {
    return (
        <tr>
            <td colSpan={colSpan} className="px-6 py-12 text-center">
                <div className="max-w-sm mx-auto flex flex-col items-center space-y-2.5">
                    {icon && (
                        <div className="w-11 h-11 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                            {icon}
                        </div>
                    )}
                    <div className="font-semibold text-sm text-slate-900 dark:text-white">{title}</div>
                    {description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {description}
                        </p>
                    )}
                    {action && <div className="pt-1">{action}</div>}
                </div>
            </td>
        </tr>
    );
}

