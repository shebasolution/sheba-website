import React from 'react';
import { Link, router } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toUrl } from '@/lib/url';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';

interface RequirementItem {
    key: string;
    category: string;
    label: string;
    current: string;
    mandatory: boolean;
    status: 'passed' | 'warning' | 'failed';
    help: string;
}

interface RequirementsProps {
    report: {
        items: RequirementItem[];
        can_proceed: boolean;
        summary: { passed: number; warning: number; failed: number };
        composer_php_constraint: string;
        laravel_version: string;
    };
}

export default function Requirements({ report }: RequirementsProps) {
    const grouped = report.items.reduce<Record<string, RequirementItem[]>>((acc, item) => {
        if (!acc[item.category]) acc[item.category] = [];
        acc[item.category].push(item);
        return acc;
    }, {});

    return (
        <InstallerLayout
            step={2}
            title="Server Requirements Inspection"
            subtitle={`Checked dynamically against composer.json (${report.composer_php_constraint}) and Laravel ${report.laravel_version} runtime checks.`}
        >
            <div className="space-y-6">
                {/* Summary Strip */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Passed</span>
                        <span className="font-display text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                            {report.summary.passed}
                        </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between">
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">Warnings</span>
                        <span className="font-display text-xl font-extrabold text-amber-600 dark:text-amber-400">
                            {report.summary.warning}
                        </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/25 flex items-center justify-between">
                        <span className="text-xs font-semibold text-red-700 dark:text-red-300">Failed</span>
                        <span className="font-display text-xl font-extrabold text-red-600 dark:text-red-400">
                            {report.summary.failed}
                        </span>
                    </div>
                </div>

                {!report.can_proceed && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-700 dark:text-red-300 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                            <XCircle className="w-4 h-4 shrink-0" />
                            <span>Critical Server Requirements Not Met</span>
                        </div>
                        <p>
                            Resolve every mandatory item marked <strong>Failed</strong> below (such as switching PHP version via cPanel &rarr; MultiPHP Manager or enabling missing extensions in PHP Selector), then click Re-check.
                        </p>
                    </div>
                )}

                {/* Categorized Checklist */}
                <div className="space-y-5">
                    {Object.entries(grouped).map(([category, items]) => (
                        <div key={category} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                                {category}
                            </div>
                            <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                                {items.map((item) => (
                                    <div key={item.key} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-slate-950/30">
                                        <div className="space-y-0.5 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                                    {item.label}
                                                </span>
                                                <Badge variant="outline" className="text-[9px]">
                                                    {item.mandatory ? 'Mandatory' : 'Optional'}
                                                </Badge>
                                            </div>
                                            {item.status !== 'passed' && (
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                                                    {item.help}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0">
                                            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                                {item.current}
                                            </span>
                                            {item.status === 'passed' && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                                                    <CheckCircle2 className="w-3 h-3" /> Passed
                                                </span>
                                            )}
                                            {item.status === 'warning' && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                                                    <AlertTriangle className="w-3 h-3" /> Warning
                                                </span>
                                            )}
                                            {item.status === 'failed' && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 text-[10px] font-bold">
                                                    <XCircle className="w-3 h-3" /> Failed
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <Link href={toUrl('/install')}>
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-1" />
                                Back
                            </Button>
                        </Link>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => router.reload()}
                        >
                            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                            Re-check Server
                        </Button>
                    </div>

                    {report.can_proceed ? (
                        <Link href={toUrl('/install/database')}>
                            <Button variant="brandGradient" size="lg" className="rounded-xl">
                                <span>Continue to Database Setup</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                    ) : (
                        <Button variant="brandGradient" size="lg" disabled className="rounded-xl">
                            <span>Fix Failed Requirements to Continue</span>
                        </Button>
                    )}
                </div>
            </div>
        </InstallerLayout>
    );
}

