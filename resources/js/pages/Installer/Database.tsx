import React, { useState } from 'react';
import axios from 'axios';
import { Link, useForm } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toUrl } from '@/lib/url';
import { ArrowLeft, ArrowRight, CheckCircle2, Database, Eye, EyeOff, Loader2, XCircle } from 'lucide-react';

interface DatabaseProps {
    initial: {
        host: string;
        port: string;
        database: string;
        username: string;
        has_saved_password: boolean;
    };
}

export default function DatabaseStep({ initial }: DatabaseProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [testing, setTesting] = useState(false);
    const [testResult, setTestResult] = useState<{ ok: boolean; has_existing_data?: boolean; message: string } | null>(null);

    const { data, setData, post, processing, errors } = useForm({
        host: initial.host || 'localhost',
        port: initial.port || '3306',
        database: initial.database || '',
        username: initial.username || '',
        password: '',
    });

    const updateField = (field: 'host' | 'port' | 'database' | 'username' | 'password', value: string) => {
        setData(field, value);
        setTestResult(null);
    };

    const handleTestConnection = async () => {
        setTesting(true);
        setTestResult(null);

        try {
            const res = await axios.post(toUrl('/install/database/test'), data);
            setTestResult(res.data);
        } catch (err: any) {
            const resp = err?.response?.data;
            setTestResult({
                ok: false,
                has_existing_data: resp?.has_existing_data,
                message: resp?.message || 'Unable to connect to the database. Verify your host, database name, username, and password.',
            });
        } finally {
            setTesting(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(toUrl('/install/database'));
    };

    const connectionReady = Boolean(testResult?.ok && !testResult?.has_existing_data);

    return (
        <InstallerLayout
            step={3}
            title="Database Configuration"
            subtitle="Enter your MySQL / MariaDB credentials created in cPanel -> MySQL Databases. Database names and usernames with cPanel prefixes (e.g. cpuser_db) are fully supported."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Database Host *
                        </label>
                        <Input
                            required
                            placeholder="localhost"
                            value={data.host}
                            onChange={(e) => updateField('host', e.target.value)}
                        />
                        {errors.host && <p className="text-xs text-red-500 mt-1">{errors.host}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Port *
                        </label>
                        <Input
                            required
                            type="number"
                            value={data.port}
                            onChange={(e) => updateField('port', e.target.value)}
                        />
                        {errors.port && <p className="text-xs text-red-500 mt-1">{errors.port}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Database Name *
                        </label>
                        <Input
                            required
                            placeholder="e.g. cpaneluser_sheba"
                            value={data.database}
                            onChange={(e) => updateField('database', e.target.value)}
                        />
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            Include your full cPanel prefix if applicable.
                        </p>
                        {errors.database && <p className="text-xs text-red-500 mt-1">{errors.database}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Database Username *
                        </label>
                        <Input
                            required
                            placeholder="e.g. cpaneluser_admin"
                            value={data.username}
                            onChange={(e) => updateField('username', e.target.value)}
                        />
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                            Username does not need to match the database name.
                        </p>
                        {errors.username && <p className="text-xs text-red-500 mt-1">{errors.username}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                        Database Password
                    </label>
                    <div className="relative">
                        <Input
                            type={showPassword ? 'text' : 'password'}
                            placeholder={initial.has_saved_password ? '•••••••• (re-enter to change)' : 'Enter database password'}
                            value={data.password}
                            onChange={(e) => updateField('password', e.target.value)}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                            aria-label="Toggle password visibility"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                </div>

                {/* Test Connection Button & Result */}
                <div className="pt-2 space-y-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleTestConnection}
                        disabled={testing || !data.host || !data.database || !data.username}
                    >
                        {testing ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                                Testing Connection...
                            </>
                        ) : (
                            <>
                                <Database className="w-4 h-4 mr-1.5 text-brand-500" />
                                Test Database Connection
                            </>
                        )}
                    </Button>

                    {testResult && (
                        <div
                            className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                                connectionReady
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                                    : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
                            }`}
                        >
                            {connectionReady ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            ) : (
                                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            )}
                            <span>{testResult.message}</span>
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <Link href={toUrl('/install/requirements')}>
                        <Button type="button" variant="outline" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                        </Button>
                    </Link>

                    <Button
                        type="submit"
                        variant="brandGradient"
                        size="lg"
                        disabled={processing || !connectionReady}
                        className="rounded-xl"
                    >
                        <span>{processing ? 'Saving...' : 'Continue to Application Config'}</span>
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                </div>
            </form>
        </InstallerLayout>
    );
}

