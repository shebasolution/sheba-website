import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Lock } from 'lucide-react';

export default function Privacy() {
    return (
        <PublicLayout>
            <Head>
                <title>Privacy Policy | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Privacy Policy and data protection standards for Sheba Solutions enterprise software and client systems."
                />
            </Head>

            <section className="pt-12 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center space-y-3 mb-12">
                        <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Legal & Compliance
                        </Badge>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                            Privacy Policy
                        </h1>
                        <p className="text-xs text-slate-500">
                            Last Updated: October 2026 // Compliant with International and Local Data Protection Standards
                        </p>
                    </div>

                    <Card className="p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                1. Commitment to Data Sovereignty
                            </h2>
                            <p>
                                Sheba Solutions ("we", "our", or "us") respects your privacy. Unlike ad-funded or subscription hostage software, our primary business model is software engineering and architectural delivery. We do not sell, rent, or trade your personal data or your organization's business records to any third parties.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                2. Information We Collect
                            </h2>
                            <p>
                                When you interact with our website or use our interactive cost estimator, we collect information you voluntarily provide such as your name, corporate email address, phone number, and architectural requirements.
                            </p>
                            <p>
                                We automatically collect minimal telemetry (such as IP addresses for DDoS rate limiting and anonymous page interaction metrics) solely for security and performance optimization.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                3. Client Code & Data Confidentiality
                            </h2>
                            <p>
                                For enterprise clients engaging our services, all project briefs, database schemas, API keys, and business logic are covered by strict non-disclosure obligations (NDA). Code written for custom software and ERP contracts is the sole intellectual property of the commissioning client upon project milestone completion.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                4. Zero-Trust Security Protocols
                            </h2>
                            <p>
                                Our web infrastructure enforces HTTPS/TLS 1.3, Content Security Policies (CSP), HTTP Strict Transport Security (HSTS), and encrypted database storage for all CRM lead entries.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                5. Contacting the Data Protection Officer
                            </h2>
                            <p>
                                For privacy inquiries, data deletion requests, or compliance audits, please contact our legal team at{' '}
                                <a href="mailto:legal@shebasolutions.com" className="text-amber-500 underline">
                                    legal@shebasolutions.com
                                </a>.
                            </p>
                        </div>
                    </Card>
                </div>
            </section>
        </PublicLayout>
    );
}
