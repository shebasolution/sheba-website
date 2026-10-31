import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Cookies() {
    return (
        <PublicLayout>
            <Head>
                <title>Cookie Policy | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Cookie and consent policies for Sheba Solutions websites and application platforms."
                />
            </Head>

            <section className="pt-12 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center space-y-3 mb-12">
                        <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Telemetry & Storage
                        </Badge>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                            Cookie & Local Storage Policy
                        </h1>
                        <p className="text-xs text-slate-500">
                            Transparent Disclosure of Client-Side Storage
                        </p>
                    </div>

                    <Card className="p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                1. What Are Cookies & Local Storage
                            </h2>
                            <p>
                                Cookies and local storage items are small text snippets stored in your browser to maintain your theme preferences, session authentication, and consent status.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                2. Storage Items We Use
                            </h2>
                            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                                <li>
                                    <strong>sheba-theme:</strong> Remembers your preferred color scheme (Dark, Light, or System default) to prevent screen flickering (anti-FOUC).
                                </li>
                                <li>
                                    <strong>sheba-consent:</strong> Remembers whether you have acknowledged our privacy and cookie banner.
                                </li>
                                <li>
                                    <strong>XSRF-TOKEN / sheba_website_session:</strong> Encrypted secure session cookies required by Laravel for CSRF protection on contact and quote forms.
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                3. Third-Party Trackers
                            </h2>
                            <p>
                                We do not embed third-party surveillance ad trackers or cross-site tracking pixels on our website.
                            </p>
                        </div>
                    </Card>
                </div>
            </section>
        </PublicLayout>
    );
}
