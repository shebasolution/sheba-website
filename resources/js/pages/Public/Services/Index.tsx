import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PageProps, Service } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowRight,
    CheckCircle2,
    Layers,
    Code2,
    Smartphone,
    BrainCircuit,
    Compass,
    Network,
    Bot,
    Shield,
    BarChart3,
    Megaphone,
} from 'lucide-react';

interface ServicesIndexProps {
    services: Service[];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Layers,
    Code2,
    Smartphone,
    BrainCircuit,
    Compass,
    Network,
    Bot,
    Shield,
    BarChart3,
    Megaphone,
};

export default function Index({ services }: ServicesIndexProps) {
    const { company } = usePage<PageProps>().props;
    const aiEnabled = company?.ai_enabled !== false;

    return (
        <PublicLayout>
            <Head>
                <title>Services &amp; Capabilities | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Custom Software Development, Web and Mobile Applications, ERP and Odoo Implementation, AI Solutions, Digital Transformation Consulting, and System Integration."
                />
            </Head>

            {/* Header */}
            <section className="relative overflow-hidden py-14 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        Our Services
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Technology Services Built for Real Business Needs
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        From custom software development and Odoo ERP implementation to practical AI automation and system integration, we deliver reliable digital solutions end-to-end.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                        <Link href="/contact">
                            <Button size="lg" variant="brand">
                                <span>Start a Project</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                        {aiEnabled && (
                            <Button
                                type="button"
                                size="lg"
                                variant="outline"
                                onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                            >
                                <Bot className="w-4 h-4 mr-1.5 text-brand-500" />
                                <span>Chat with Sheba AI</span>
                            </Button>
                        )}
                    </div>
                </div>
            </section>

            {/* Service Grid */}
            <section className="py-16 md:py-20 sheba-light-gradient">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {services.map((service, index) => {
                            const Icon = iconMap[service.icon] || Code2;
                            return (
                                <Card
                                    key={service.id}
                                    className="overflow-hidden flex flex-col justify-between bg-white/95 dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 sheba-card-interactive group"
                                >
                                    <div>
                                        {/* Upper Light Gradient Header Strip */}
                                        <div className="sheba-card-gradient px-7 py-5 border-b border-brand-500/15 dark:border-slate-800 flex items-center justify-between relative overflow-hidden">
                                            <div className="absolute inset-0 sheba-dot-pattern opacity-35 dark:opacity-20 pointer-events-none" aria-hidden="true" />
                                            <div
                                                className="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300"
                                                style={{
                                                    background: 'linear-gradient(135deg, var(--brand-primary, #107f77) 0%, #06b6d4 100%)',
                                                }}
                                            >
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <span className="relative z-10 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-900/75 border border-brand-500/20 text-brand-700 dark:text-brand-300">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <div className="p-7 pb-0 space-y-4">
                                            <div>
                                                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                                                </h2>
                                                <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mt-1">
                                                    {service.tagline}
                                                </p>
                                            </div>

                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {service.description}
                                            </p>

                                            {service.features && service.features.length > 0 && (
                                                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                                                    {service.features.slice(0, 3).map((feat, fIdx) => (
                                                        <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                                                            <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                                                            <span>{feat.title}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-7 pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">
                                        <Link href={`/services/${service.slug}`} className="w-full block">
                                            <Button
                                                variant="brandGradient"
                                                className="w-full justify-between rounded-xl px-5"
                                            >
                                                <span>View Service Details</span>
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
