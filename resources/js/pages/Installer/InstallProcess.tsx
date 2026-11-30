import React, { useState } from 'react';
import axios from 'axios';
import { Link } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { toUrl } from '@/lib/url';
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ExternalLink,
    Loader2,
    Lock,
    Rocket,
    ShieldCheck,
    XCircle,
} from 'lucide-react';

interface InstallProcessProps {
    summary: {
        database_host: string;
        database_port: number;
        database_name: string;
        database_user: string;
        app_name: string;
        app_url: string;
        app_env: string;
        app_timezone: string;
        app_locale: string;
        admin_name: string;
        admin_email: string;
    };
}

interface CompletedStep {
    step: string;
    label: string;
    status: string;
}

export default function InstallProcess({ summary }: InstallProcessProps) {
    const [installing, setInstalling] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [completedData, setCompletedData] = useState<{
        steps: CompletedStep[];
        app_url: string;
        login_url: string;
        admin_email: string;
    } | null>(null);

    const handleInstall = async () => {
        setInstalling(true);
        setErrorMessage(null);

        try {
            const res = await axios.post(toUrl('/install/execute'));
            if (res.data?.ok) {
                setCompletedData({
                    steps: res.data.steps || [],
                    app_url: res.data.app_url || summary.app_url,
                    login_url: res.data.login_url || `${summary.app_url}/admin/login`,
                    admin_email: res.data.admin_email || summary.admin_email,
                });
            } else {
                setErrorMessage(res.data?.message || 'Installation failed.');
            }
        } catch (err: any) {
            setErrorMessage(
                err?.response?.data?.message ||
                    'An error occurred during installation. You can resolve the issue and safely retry without duplicating existing tables.'
            );
        } finally {
            setInstalling(false);
        }
    };

    if (completedData) {
        return (
            <InstallerLayout
                step={7}
                title="Installation Completed Successfully"
                subtitle="Sheba Solutions is configured, migrated, seeded with essential data, and locked against browser reinstallation."
            >
                <div className="space-y-6">
                    <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div className="space-y-1 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                            <div className="font-bold text-base">Application Ready for Production</div>
                            <p>
                                Your installation lock has been written and the setup wizard is now disabled automatically.
                            </p>
                        </div>
                    </div>

                    {/* Access Summary (Never displays password) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-1">
                            <div className="text-slate-500 dark:text-slate-400 uppercase font-semibold text-[10px]">
                                Application URL
                            </div>
                            <a
                                href={completedData.app_url}
                                className="font-semibold text-brand-700 dark:text-brand-400 hover:underline inline-flex items-center gap-1 break-all"
                            >
                                <span>{completedData.app_url}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                        </div>

                        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-1">
                            <div className="text-slate-500 dark:text-slate-400 uppercase font-semibold text-[10px]">
                                Admin Login URL
                            </div>
                            <a
                                href={completedData.login_url}
                                className="font-semibold text-brand-700 dark:text-brand-400 hover:underline inline-flex items-center gap-1 break-all"
                            >
                                <span>{completedData.login_url}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                        </div>

                        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-1">
                            <div className="text-slate-500 dark:text-slate-400 uppercase font-semibold text-[10px]">
                                Administrator Email
                            </div>
                            <div className="font-semibold text-slate-900 dark:text-white break-all">
                                {completedData.admin_email}
                            </div>
                        </div>
                    </div>

                    {/* Completed Steps */}
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-white dark:bg-slate-950/30">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                            Executed Setup Steps
                        </div>
                        {completedData.steps.map((s) => (
                            <div key={s.step} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                <span>{s.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Post-Installation Security Reminders */}
                    <div className="rounded-xl border border-brand-500/20 sheba-card-gradient p-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-brand-500" />
                            <span>Post-Installation Security Checklist</span>
                        </div>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Enable <strong>Two-Factor Authentication (2FA)</strong> under Admin &rarr; Security &amp; 2FA after signing in.</li>
                            <li>Verify your cPanel domain uses AutoSSL / HTTPS and keep file permissions at <code>0640</code> on <code>.env</code>.</li>
                            <li>Configure optional Claude / OpenAI API keys in <code>.env</code> or Admin &rarr; Sheba AI Center when ready.</li>
                        </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap justify-end gap-3">
                        <a href={completedData.app_url}>
                            <Button variant="outline" size="lg" className="rounded-xl">
                                Visit Website
                            </Button>
                        </a>
                        <a href={completedData.login_url}>
                            <Button variant="brandGradient" size="lg" className="rounded-xl">
                                <span>Continue to Login</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </a>
                    </div>
                </div>
            </InstallerLayout>
        );
    }

    return (
        <InstallerLayout
            step={6}
            title="Review & Run Installation"
            subtitle="Confirm your configuration below. No passwords are displayed. Click Install to write .env, migrate the database, seed essentials, and lock the installer."
        >
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400 text-[10px]">
                            Database Connection
                        </div>
                        <div><strong>Host:</strong> {summary.database_host}:{summary.database_port}</div>
                        <div><strong>Database:</strong> {summary.database_name}</div>
                        <div><strong>User:</strong> {summary.database_user}</div>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400 text-[10px]">
                            Application Settings
                        </div>
                        <div><strong>Name:</strong> {summary.app_name}</div>
                        <div><strong>URL:</strong> {summary.app_url}</div>
                        <div><strong>Env:</strong> {summary.app_env} (Debug Off)</div>
                        <div><strong>Timezone:</strong> {summary.app_timezone} ({summary.app_locale})</div>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                        <div className="font-bold uppercase tracking-wider text-brand-700 dark:text-brand-400 text-[10px]">
                            Super Administrator
                        </div>
                        <div><strong>Name:</strong> {summary.admin_name}</div>
                        <div><strong>Email:</strong> {summary.admin_email}</div>
                        <div className="inline-flex items-center gap-1 text-slate-500">
                            <Lock className="w-3 h-3" /> Password securely hashed on install
                        </div>
                    </div>
                </div>

                {installing && (
                    <div className="p-5 rounded-xl sheba-card-gradient border border-brand-500/25 flex items-center gap-3 text-sm font-medium text-slate-800 dark:text-slate-100">
                        <Loader2 className="w-5 h-5 text-brand-500 animate-spin shrink-0" />
                        <span>Generating .env, executing database migrations, seeding essential system data, and creating your administrator account...</span>
                    </div>
                )}

                {errorMessage && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300 flex items-start gap-2.5">
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                            <div className="font-bold">Installation Interrupted</div>
                            <p className="mt-0.5">{errorMessage}</p>
                        </div>
                    </div>
                )}

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <Link href={toUrl('/install/admin')}>
                        <Button type="button" variant="outline" size="sm" disabled={installing}>
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                        </Button>
                    </Link>

                    <Button
                        type="button"
                        variant="brandGradient"
                        size="lg"
                        onClick={handleInstall}
                        disabled={installing}
                        className="rounded-xl"
                    >
                        {installing ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                                Installing...
                            </>
                        ) : (
                            <>
                                <Rocket className="w-4 h-4 mr-1.5" />
                                Install Sheba Solutions
                            </>
                        )}
                    </Button>
                </div>
            </div>
        </InstallerLayout>
    );
}

