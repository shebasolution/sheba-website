import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { AdminLayout } from '@/layouts/AdminLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    ShieldCheck,
    ShieldAlert,
    KeyRound,
    Smartphone,
    Laptop,
    LogOut,
    CheckCircle2,
    Lock,
    Copy,
    Check,
} from 'lucide-react';

interface ActiveSession {
    ip_address: string;
    user_agent: string;
    is_current: boolean;
    last_active: string;
}

interface SecurityProps {
    has2fa: boolean;
    qrCodeSvg: string | null;
    secretKey: string | null;
    activeSessions?: ActiveSession[];
}

export default function Index({
    has2fa,
    qrCodeSvg,
    secretKey,
    activeSessions = [],
}: SecurityProps) {
    const sessionList = activeSessions ?? [];
    const [confirmCode, setConfirmCode] = useState('');
    const [disablePassword, setDisablePassword] = useState('');
    const [logoutPassword, setLogoutPassword] = useState('');
    const [isDisabling, setIsDisabling] = useState(false);
    const [copiedSecret, setCopiedSecret] = useState(false);

    const handleEnable2fa = () => {
        router.post('/admin/security/2fa/enable');
    };

    const handleConfirm2fa = (e: React.FormEvent) => {
        e.preventDefault();
        router.post('/admin/security/2fa/confirm', { code: confirmCode });
    };

    const handleDisable2fa = (e: React.FormEvent) => {
        e.preventDefault();
        router.post(
            '/admin/security/2fa/disable',
            { password: disablePassword },
            {
                onSuccess: () => {
                    setIsDisabling(false);
                    setDisablePassword('');
                },
            }
        );
    };

    const handleLogoutOthers = (e: React.FormEvent) => {
        e.preventDefault();
        router.post('/admin/security/sessions/logout-others', {
            password: logoutPassword,
        }, {
            onSuccess: () => setLogoutPassword(''),
        });
    };

    const copySecret = () => {
        if (secretKey) {
            navigator.clipboard.writeText(secretKey);
            setCopiedSecret(true);
            setTimeout(() => setCopiedSecret(false), 2000);
        }
    };

    return (
        <AdminLayout
            title="Enterprise Security & 2FA Governance"
            subtitle="Manage TOTP two-factor hardware authentication, active sessions, and credential hardening."
        >
            <Head title="Security & 2FA - Sheba Admin" />

            <div className="space-y-8 max-w-4xl">
                {/* 2FA Status Card */}
                <Card className="p-6 space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-3">
                            <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                                    has2fa
                                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500'
                                        : 'bg-amber-500/10 border border-amber-500/20 text-amber-500'
                                }`}
                            >
                                {has2fa ? (
                                    <ShieldCheck className="w-6 h-6" />
                                ) : (
                                    <ShieldAlert className="w-6 h-6" />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                                    Two-Factor Authentication (TOTP)
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Adds a cryptographic time-based one-time password layer to your account.
                                </p>
                            </div>
                        </div>

                        <Badge
                            variant={has2fa ? 'default' : 'outline'}
                            className={`capitalize ${has2fa ? 'bg-emerald-500 text-white' : 'text-amber-500 border-amber-500/30'}`}
                        >
                            {has2fa ? 'Active & Enforced' : 'Not Enrolled'}
                        </Badge>
                    </div>

                    {!has2fa ? (
                        <div className="space-y-6">
                            {!qrCodeSvg ? (
                                <div className="space-y-4">
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                        Protect your administrative control panel from brute-force password guessing. Once enabled, signing in will require a code from Google Authenticator, 1Password, or Authy.
                                    </p>
                                    <Button onClick={handleEnable2fa}>
                                        <KeyRound className="w-4 h-4 mr-2" />
                                        Begin 2FA Enrollment
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                                    <div className="space-y-2">
                                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                                            Step 1: Scan QR Code with Authenticator
                                        </h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Open Google Authenticator, 1Password, or Microsoft Authenticator and scan this SVG code:
                                        </p>
                                    </div>

                                    {/* SVG QR Code Display */}
                                    <div className="flex flex-col sm:flex-row items-center gap-6">
                                        <div
                                            className="p-3 bg-white rounded-xl shadow-md w-48 h-48 flex items-center justify-center"
                                            dangerouslySetInnerHTML={{ __html: qrCodeSvg }}
                                        />

                                        <div className="space-y-3 text-xs max-w-sm">
                                            <div>
                                                <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                                                    Manual Secret Key:
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <code className="p-2 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[11px] text-amber-500 select-all">
                                                        {secretKey}
                                                    </code>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-8 text-xs"
                                                        onClick={copySecret}
                                                    >
                                                        {copiedSecret ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                                    </Button>
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                                If you cannot scan the QR code, type the secret key manually into your app.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Step 2: Confirm TOTP code */}
                                    <form onSubmit={handleConfirm2fa} className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                                            Step 2: Enter 6-digit Code to Confirm
                                        </label>
                                        <div className="flex items-center gap-3 max-w-xs">
                                            <Input
                                                required
                                                type="text"
                                                maxLength={6}
                                                placeholder="000000"
                                                className="tracking-widest font-mono text-center text-lg"
                                                value={confirmCode}
                                                onChange={(e) => setConfirmCode(e.target.value)}
                                            />
                                            <Button type="submit">
                                                Verify & Activate
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-xs text-emerald-500 font-medium">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Your account is protected by hardware-level two-factor authentication.</span>
                            </div>

                            {!isDisabling ? (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-red-500 hover:text-red-600"
                                    onClick={() => setIsDisabling(true)}
                                >
                                    Disable Two-Factor Authentication
                                </Button>
                            ) : (
                                <form onSubmit={handleDisable2fa} className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 space-y-3 max-w-md">
                                    <span className="font-bold text-xs text-red-500 block">
                                        Confirm Master Password to Disable
                                    </span>
                                    <Input
                                        type="password"
                                        required
                                        placeholder="Enter your current password"
                                        value={disablePassword}
                                        onChange={(e) => setDisablePassword(e.target.value)}
                                    />
                                    <div className="flex gap-2">
                                        <Button type="submit" size="sm" className="bg-red-500 hover:bg-red-600">
                                            Confirm Disable
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setIsDisabling(false)}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}
                </Card>

                {/* Active Sessions Card */}
                <Card className="p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div>
                            <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                Active Browser Sessions
                            </h3>
                            <p className="text-xs text-slate-500">
                                Devices and locations currently authenticated under your administrator credentials.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {sessionList.map((session, idx) => (
                            <div
                                key={idx}
                                className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <Laptop className="w-5 h-5 text-amber-500" />
                                    <div>
                                        <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                            <span>{session.user_agent}</span>
                                            {session.is_current && (
                                                <Badge variant="default" className="text-[9px] py-0">
                                                    This Device
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="text-[11px] text-slate-500 mt-0.5">
                                            IP: {session.ip_address} · Last Active: {session.last_active}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleLogoutOthers} className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                        <label className="block text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                            Log Out All Other Devices
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                            <Input
                                type="password"
                                required
                                placeholder="Your password"
                                value={logoutPassword}
                                onChange={(e) => setLogoutPassword(e.target.value)}
                            />
                            <Button type="submit" variant="outline" className="shrink-0 text-red-500 hover:text-red-600">
                                <LogOut className="w-4 h-4 mr-1.5" />
                                Invalidate Others
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AdminLayout>
    );
}
