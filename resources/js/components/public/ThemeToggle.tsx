import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
    const { theme, setTheme } = useTheme();

    return (
        <div className={cn('inline-flex items-center rounded-full border border-slate-200 bg-white/80 p-0.5 shadow-xs backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80', className)}>
            <button
                type="button"
                onClick={() => setTheme('light')}
                className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer',
                    theme === 'light'
                        ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                )}
                title="Light Mode"
                aria-label="Switch to light mode"
            >
                <Sun className="h-3.5 w-3.5" />
            </button>
            <button
                type="button"
                onClick={() => setTheme('dark')}
                className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer',
                    theme === 'dark'
                        ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                )}
                title="Dark Mode"
                aria-label="Switch to dark mode"
            >
                <Moon className="h-3.5 w-3.5" />
            </button>
            <button
                type="button"
                onClick={() => setTheme('system')}
                className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer',
                    theme === 'system'
                        ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                )}
                title="System Theme"
                aria-label="Use system theme preference"
            >
                <Monitor className="h-3.5 w-3.5" />
            </button>
        </div>
    );
}
