import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Terms() {
    return (
        <PublicLayout>
            <Head>
                <title>Terms of Service | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Terms of Service and commercial software licensing standards for Sheba Solutions."
                />
            </Head>

            <section className="pt-12 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center space-y-3 mb-12">
                        <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Contractual Standards
                        </Badge>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                            Terms of Service
                        </h1>
                        <p className="text-xs text-slate-500">
                            Effective Date: October 2026 // Governing Commercial Engagements & System Delivery
                        </p>
                    </div>

                    <Card className="p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                1. Overview & Agreement
                            </h2>
                            <p>
                                By accessing the Sheba Solutions web portal or engaging our software engineering services, you agree to comply with and be bound by these Terms of Service. Individual Statement of Work (SOW) documents supersede these terms where specific project terms are explicitly detailed.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                2. Intellectual Property & 100% Code Ownership
                            </h2>
                            <p>
                                Sheba Solutions provides a 100% Code Ownership Guarantee. Upon settlement of final milestone deliverables for bespoke software, ERP implementations, and agentic workflows, all tailored source code, database architectures, and infrastructure configuration files are transferred in full to the client without recurring licensing fees.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                3. Warranty & Defect Remediation
                            </h2>
                            <p>
                                All production deployments delivered by Sheba Solutions include a 90-day defect remediation warranty starting from user acceptance sign-off. Any functional discrepancies against agreed architectural specifications will be resolved at zero additional cost.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                4. Acceptable System Use
                            </h2>
                            <p>
                                You agree not to use our web platforms or deployed systems for unlawful activities, distributed denial of service attempts, or unauthorized vulnerability penetration without prior written authorization.
                            </p>
                        </div>
                    </Card>
                </div>
            </section>
        </PublicLayout>
    );
}
