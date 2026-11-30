import React from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { toUrl } from '@/lib/url';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';

interface AlreadyInstalledProps {
    message: string;
    appUrl: string;
    loginUrl: string;
}

export default function AlreadyInstalled({ message, appUrl, loginUrl }: AlreadyInstalledProps) {
    return (
        <div className="min-h-screen sheba-light-gradient text-slate-900 dark:text-slate-100 flex items-center justify-center p-4">
            <Head title="Already Installed | Sheba Solutions" />

            <div className="w-full max-w-lg rounded-2xl border border-brand-500/20 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 shadow-xl p-8 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-2xl sheba-card-gradient border border-brand-500/25 flex items-center justify-center text-brand-600 dark:text-brand-400">
                    <Lock className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Installer Locked</span>
                    </div>
                    <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                        {message}
                    </h1>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        For security, web-based reinstallation is permanently disabled while an active installation lock is present.
                    </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                    <a href={appUrl || toUrl('/')}>
                        <Button variant="outline" className="w-full sm:w-auto rounded-xl">
                            Go to Website
                        </Button>
                    </a>
                    <a href={loginUrl || toUrl('/admin/login')}>
                        <Button variant="brandGradient" className="w-full sm:w-auto rounded-xl">
                            <span>Admin Sign In</span>
                            <ArrowRight className="w-4 h-4 ml-1.5" />
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    );
}

