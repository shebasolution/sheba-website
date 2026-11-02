import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, Mail, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { toUrl } from '@/lib/url';

interface LoginProps {
    status?: string | null;
}

export default function Login({ status }: LoginProps) {
    const { data, setData, post, processing, errors } = useForm({
        email: 'admin@shebasolution.com',
        password: '',
        remember: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(toUrl('/admin/login'));
    };

    return (
        <AuthLayout
            title="Sheba Solutions Admin"
            subtitle="Mission-Control Access & Enterprise CRM"
        >
            <Head title="Admin Login - Sheba Solutions" />

            {status && (
                <div className="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-500 font-medium">
                    {status}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                        Administrator Email
                    </label>
                    <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                            type="email"
                            required
                            className="pl-9"
                            placeholder="admin@shebasolutions.com"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                        Master Password
                    </label>
                    <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <Input
                            type="password"
                            required
                            className="pl-9"
                            placeholder="••••••••••••"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                        />
                    </div>
                    {errors.password && (
                        <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>
                    )}
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
                        />
                        <span>Remember credentials</span>
                    </label>

                    <Link href="/" className="text-amber-500 hover:underline">
                        Return to site
                    </Link>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full mt-4 shadow-lg shadow-amber-500/20"
                    disabled={processing}
                >
                    {processing ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Authenticating...
                        </>
                    ) : (
                        <>
                            <ShieldCheck className="w-4 h-4 mr-2" />
                            Sign In to Portal
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                    )}
                </Button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 text-center">
                Default Superadmin: <span className="font-mono text-amber-500">admin@shebasolution.com</span> // <span className="font-mono text-amber-500">password</span>
            </div>
        </AuthLayout>
    );
}
