import React, { ReactNode } from 'react';
import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from '@/components/public/ThemeToggle';

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100 p-4 sm:p-6 hero-mesh">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-md">
                <div className="text-center mb-8 flex flex-col items-center">
                    <Logo />
                    <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-4">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                            {subtitle}
                        </p>
                    )}
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur-xl dark:border-amber-500/20 dark:bg-[#0b0f1d]/90">
                    {children}
                </div>

                <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
                    Protected by enterprise-grade security & two-factor authentication.
                </p>
            </div>
        </div>
    );
}

export default AuthLayout;
