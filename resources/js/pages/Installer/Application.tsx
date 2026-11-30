import React from 'react';
import { Link, useForm } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toUrl } from '@/lib/url';
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';

interface ApplicationProps {
    initial: {
        app_name: string;
        app_url: string;
        app_env: 'production' | 'staging';
        app_timezone: string;
        app_locale: 'en' | 'am';
        app_debug: boolean;
    };
    timezones: string[];
    locales: Array<{ value: string; label: string }>;
}

export default function Application({ initial, timezones, locales }: ApplicationProps) {
    const { data, setData, post, processing, errors } = useForm({
        app_name: initial.app_name || 'Sheba Solutions',
        app_url: initial.app_url || '',
        app_env: initial.app_env || 'production',
        app_timezone: initial.app_timezone || 'Africa/Addis_Ababa',
        app_locale: initial.app_locale || 'en',
        app_debug: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(toUrl('/install/application'));
    };

    const isProduction = data.app_env === 'production';

    return (
        <InstallerLayout
            step={4}
            title="Application Configuration"
            subtitle="Configure your website identity, primary URL, production environment settings, timezone, and default language."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Application Name *
                        </label>
                        <Input
                            required
                            value={data.app_name}
                            onChange={(e) => setData('app_name', e.target.value)}
                            placeholder="Sheba Solutions"
                        />
                        {errors.app_name && <p className="text-xs text-red-500 mt-1">{errors.app_name}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Application URL *
                        </label>
                        <Input
                            required
                            type="url"
                            value={data.app_url}
                            onChange={(e) => setData('app_url', e.target.value)}
                            placeholder="https://yourdomain.com"
                        />
                        {errors.app_url && <p className="text-xs text-red-500 mt-1">{errors.app_url}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Environment *
                        </label>
                        <select
                            className="w-full h-10 px-3 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                            value={data.app_env}
                            onChange={(e) => {
                                const env = e.target.value as 'production' | 'staging';
                                setData('app_env', env);
                                if (env === 'production') {
                                    setData('app_debug', false);
                                }
                            }}
                        >
                            <option value="production">Production (Recommended)</option>
                            <option value="staging">Staging</option>
                        </select>
                        {errors.app_env && <p className="text-xs text-red-500 mt-1">{errors.app_env}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Timezone *
                        </label>
                        <select
                            className="w-full h-10 px-3 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                            value={data.app_timezone}
                            onChange={(e) => setData('app_timezone', e.target.value)}
                        >
                            {timezones.map((tz) => (
                                <option key={tz} value={tz}>
                                    {tz}
                                </option>
                            ))}
                        </select>
                        {errors.app_timezone && <p className="text-xs text-red-500 mt-1">{errors.app_timezone}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Default Locale *
                        </label>
                        <select
                            className="w-full h-10 px-3 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                            value={data.app_locale}
                            onChange={(e) => setData('app_locale', e.target.value as 'en' | 'am')}
                        >
                            {locales.map((loc) => (
                                <option key={loc.value} value={loc.value}>
                                    {loc.label}
                                </option>
                            ))}
                        </select>
                        {errors.app_locale && <p className="text-xs text-red-500 mt-1">{errors.app_locale}</p>}
                    </div>
                </div>

                {/* Debug Mode Security Safeguard */}
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-2">
                    <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                        <input
                            type="checkbox"
                            disabled={isProduction}
                            checked={!isProduction && data.app_debug}
                            onChange={(e) => setData('app_debug', e.target.checked)}
                            className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                        />
                        <span>Enable Debug Mode (APP_DEBUG)</span>
                    </label>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>
                            Debug mode is automatically enforced as <strong>disabled (false)</strong> in Production to prevent exposing stack traces or environment secrets.
                        </span>
                    </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <Link href={toUrl('/install/database')}>
                        <Button type="button" variant="outline" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                        </Button>
                    </Link>

                    <Button type="submit" variant="brandGradient" size="lg" disabled={processing} className="rounded-xl">
                        <span>{processing ? 'Saving...' : 'Continue to Admin Setup'}</span>
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                </div>
            </form>
        </InstallerLayout>
    );
}

