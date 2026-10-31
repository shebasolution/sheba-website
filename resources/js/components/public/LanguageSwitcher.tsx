import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

export function LanguageSwitcher({ className }: { className?: string }) {
    const { locale, setLocale } = useTranslation();

    return (
        <div className={cn('inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2 py-1 text-xs font-medium shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80', className)}>
            <Globe className="h-3.5 w-3.5 text-amber-500" />
            <button
                type="button"
                onClick={() => setLocale('en')}
                className={cn(
                    'px-1.5 py-0.5 rounded transition-colors cursor-pointer',
                    locale === 'en'
                        ? 'font-bold text-amber-500'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                )}
            >
                EN
            </button>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <button
                type="button"
                onClick={() => setLocale('am')}
                className={cn(
                    'px-1.5 py-0.5 rounded transition-colors cursor-pointer',
                    locale === 'am'
                        ? 'font-bold text-amber-500'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                )}
            >
                አማ
            </button>
        </div>
    );
}
