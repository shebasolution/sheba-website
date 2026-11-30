import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { toUrl } from '@/lib/url';
import { ArrowRight, BookOpen, CheckCircle2, Database, Server, ShieldCheck, Terminal } from 'lucide-react';

interface WelcomeProps {
    appName: string;
    appVersion: string;
    laravelVersion: string;
    phpVersion: string;
}

export default function Welcome({ appName, appVersion, laravelVersion, phpVersion }: WelcomeProps) {
    const [showGuide, setShowGuide] = useState(false);

    return (
        <InstallerLayout
            step={1}
            title={`Welcome to ${appName}`}
            subtitle="Follow this guided setup wizard to verify server compatibility, connect your MySQL database, configure your website, and create your Super Administrator account."
        >
            <div className="space-y-6">
                {/* Package Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl sheba-card-gradient border border-brand-500/20">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Application Version
                        </div>
                        <div className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                            {appName} v{appVersion}
                        </div>
                    </div>
                    <div className="p-4 rounded-xl sheba-card-gradient border border-brand-500/20">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Framework Runtime
                        </div>
                        <div className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                            Laravel {laravelVersion}
                        </div>
                    </div>
                    <div className="p-4 rounded-xl sheba-card-gradient border border-brand-500/20">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Detected PHP
                        </div>
                        <div className="font-display font-bold text-lg text-brand-700 dark:text-brand-400 mt-0.5">
                            PHP {phpVersion}
                        </div>
                    </div>
                </div>

                {/* Before You Begin */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-5 space-y-3">
                    <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        Before You Begin Setup
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
                        <div className="flex items-start gap-2.5">
                            <Database className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                            <span>Have your empty cPanel MySQL database name, username (with All Privileges), and password ready.</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Server className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                            <span>Confirm PHP 8.2+ and required extensions via the automated check in Step 2.</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                            <span>No manual <code>.env</code> editing or Artisan commands required—everything runs securely server-side.</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                            <span>Once completed, this installer locks itself automatically so nobody can overwrite your site.</span>
                        </div>
                    </div>
                </div>

                {/* Expandable Quick Documentation & Requirements Reference */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => setShowGuide((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-400 hover:underline cursor-pointer"
                    >
                        <BookOpen className="w-4 h-4" />
                        <span>{showGuide ? 'Hide cPanel Quick Guide' : 'View cPanel Quick Installation & Requirements Guide'}</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <Link href={toUrl('/install/requirements')}>
                            <Button size="lg" variant="brandGradient" className="rounded-xl">
                                <span>Start Installation</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {showGuide && (
                    <div className="rounded-xl border border-brand-500/20 bg-white dark:bg-slate-950/70 p-5 text-xs text-slate-600 dark:text-slate-300 space-y-2.5 leading-relaxed">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <Terminal className="w-4 h-4 text-brand-500" />
                            <span>cPanel Shared Hosting Checklist (Full Guide in docs/INSTALLATION.md)</span>
                        </div>
                        <ul className="list-disc pl-5 space-y-1">
                            <li><strong>PHP Version:</strong> PHP 8.2 or 8.3 (manageable under cPanel &rarr; MultiPHP Manager).</li>
                            <li><strong>MySQL Database:</strong> Create database and user via cPanel &rarr; MySQL Database Wizard and grant ALL PRIVILEGES.</li>
                            <li><strong>Permissions:</strong> Ensure <code>storage/</code> and <code>bootstrap/cache/</code> are writable (0755).</li>
                            <li><strong>Document Root:</strong> Point your domain root to the extracted <code>public/</code> directory whenever supported.</li>
                        </ul>
                    </div>
                )}
            </div>
        </InstallerLayout>
    );
}

