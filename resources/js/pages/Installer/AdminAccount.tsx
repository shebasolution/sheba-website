import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import { InstallerLayout } from '@/layouts/InstallerLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toUrl } from '@/lib/url';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface AdminAccountProps {
    initial: {
        name: string;
        email: string;
    };
}

export default function AdminAccount({ initial }: AdminAccountProps) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: initial.name || '',
        email: initial.email || '',
        password: '',
        password_confirmation: '',
    });

    const passwordChecks = [
        { label: 'At least 8 characters', ok: data.password.length >= 8 },
        { label: 'Uppercase & lowercase letters', ok: /[A-Z]/.test(data.password) && /[a-z]/.test(data.password) },
        { label: 'Contains a number', ok: /\d/.test(data.password) },
        { label: 'Contains a symbol (!@#$%^&*)', ok: /[^A-Za-z0-9]/.test(data.password) },
        { label: 'Passwords match', ok: data.password.length > 0 && data.password === data.password_confirmation },
    ];

    const allPasswordRulesMet = passwordChecks.every((c) => c.ok);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(toUrl('/install/admin'));
    };

    return (
        <InstallerLayout
            step={5}
            title="Create Super Administrator Account"
            subtitle="Configure the primary administrator credentials for managing pages, products, services, CRM leads, and AI settings."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="p-3.5 rounded-xl sheba-card-gradient border border-brand-500/20 flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                    <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0" />
                    <span>
                        Assigned Role: <strong className="font-mono text-brand-700 dark:text-brand-300">super_admin</strong> (full access &amp; optional 2FA available post-login).
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Full Name *
                        </label>
                        <Input
                            required
                            placeholder="e.g. Abebe Kebede"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Administrator Email *
                        </label>
                        <Input
                            required
                            type="email"
                            placeholder="admin@yourdomain.com"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Strong Password *
                        </label>
                        <div className="relative">
                            <Input
                                required
                                type={showPassword ? 'text' : 'password'}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                        {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-1">
                            Confirm Password *
                        </label>
                        <Input
                            required
                            type={showPassword ? 'text' : 'password'}
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                        />
                    </div>
                </div>

                {/* Live Password Strength Criteria */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800">
                    {passwordChecks.map((rule) => (
                        <div
                            key={rule.label}
                            className={`flex items-center gap-2 text-xs ${
                                rule.ok ? 'text-emerald-600 dark:text-emerald-400 font-medium' : 'text-slate-500 dark:text-slate-400'
                            }`}
                        >
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${rule.ok ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-700'}`} />
                            <span>{rule.label}</span>
                        </div>
                    ))}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                    <Link href={toUrl('/install/application')}>
                        <Button type="button" variant="outline" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-1" /> Back
                        </Button>
                    </Link>

                    <Button
                        type="submit"
                        variant="brandGradient"
                        size="lg"
                        disabled={processing || !allPasswordRulesMet}
                        className="rounded-xl"
                    >
                        <span>{processing ? 'Validating...' : 'Review & Install'}</span>
                        <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                </div>
            </form>
        </InstallerLayout>
    );
}

