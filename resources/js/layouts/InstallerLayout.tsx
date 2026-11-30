import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Check, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toUrl } from '@/lib/url';

interface InstallerLayoutProps {
    step: number;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
}

const steps = [
    { number: 1, label: 'Welcome', path: '/install' },
    { number: 2, label: 'Requirements', path: '/install/requirements' },
    { number: 3, label: 'Database', path: '/install/database' },
    { number: 4, label: 'Application', path: '/install/application' },
    { number: 5, label: 'Admin', path: '/install/admin' },
    { number: 6, label: 'Install', path: '/install/execute' },
    { number: 7, label: 'Complete', path: '/install/execute' },
];

export function InstallerLayout({ step, title, subtitle, children }: InstallerLayoutProps) {
    return (
        <div className="min-h-screen sheba-light-gradient text-slate-900 dark:text-slate-100 flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
            <Head title={`${title} | Sheba Solutions Installer`} />

            <div className="w-full max-w-4xl mx-auto space-y-6">
                {/* Brand Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md"
                            style={{
                                background: 'linear-gradient(135deg, var(--brand-primary, #107f77) 0%, #06b6d4 100%)',
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                                <path
                                    d="M4 18L5.5 8L9.5 13L12 6L14.5 13L18.5 8L20 18H4Z"
                                    fill="currentColor"
                                    fillOpacity="0.92"
                                />
                            </svg>
                        </div>
                        <div>
                            <div className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                                SHEBA<span className="text-brand-500">.</span> SOLUTIONS
                            </div>
                            <div className="text-[11px] font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400 mt-1">
                                Self-Hosted Installation Wizard
                            </div>
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/80 border border-brand-500/20 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-2xs self-start sm:self-auto">
                        <ShieldCheck className="w-4 h-4 text-brand-500" />
                        <span>cPanel &amp; Cloud Ready</span>
                    </div>
                </div>

                {/* Progress Stepper */}
                <div className="rounded-2xl border border-brand-500/15 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md p-4 shadow-sm overflow-x-auto">
                    <ol className="flex items-center justify-between min-w-[540px] gap-2">
                        {steps.map((s) => {
                            const isCompleted = step > s.number;
                            const isActive = step === s.number;
                            return (
                                <li key={s.number} className="flex items-center gap-2 flex-1 last:flex-initial">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={cn(
                                                'h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors',
                                                isCompleted
                                                    ? 'bg-emerald-500 text-white'
                                                    : isActive
                                                      ? 'bg-brand-500 text-white shadow-sm'
                                                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                                            )}
                                        >
                                            {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.number}
                                        </div>
                                        <span
                                            className={cn(
                                                'text-xs font-medium whitespace-nowrap',
                                                isActive
                                                    ? 'text-slate-900 dark:text-white font-bold'
                                                    : isCompleted
                                                      ? 'text-emerald-600 dark:text-emerald-400'
                                                      : 'text-slate-500 dark:text-slate-400'
                                            )}
                                        >
                                            {isCompleted && s.number < step && s.number <= 5 ? (
                                                <Link href={toUrl(s.path)} className="hover:underline">
                                                    {s.label}
                                                </Link>
                                            ) : (
                                                s.label
                                            )}
                                        </span>
                                    </div>
                                    {s.number < steps.length && (
                                        <div
                                            className={cn(
                                                'h-[2px] flex-1 rounded-full',
                                                isCompleted ? 'bg-emerald-400/70' : 'bg-slate-200 dark:bg-slate-800'
                                            )}
                                        />
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </div>

                {/* Main Wizard Card */}
                <div className="rounded-2xl border border-brand-500/20 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 shadow-xl overflow-hidden">
                    <div className="sheba-card-gradient px-6 sm:px-8 py-5 border-b border-brand-500/15 dark:border-slate-800">
                        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                            {title}
                        </h1>
                        {subtitle && (
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <div className="p-6 sm:p-8">{children}</div>
                </div>
            </div>

            <footer className="w-full max-w-4xl mx-auto mt-8 text-center text-[11px] text-slate-500 dark:text-slate-400">
                Sheba Solutions Self-Hosted Installer · Locked automatically once setup completes.
            </footer>
        </div>
    );
}

