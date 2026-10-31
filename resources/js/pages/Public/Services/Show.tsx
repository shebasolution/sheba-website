import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { CyberThreatMap } from '@/components/public/CyberThreatMap';
import { Service, Project } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowRight,
    Calculator,
    CheckCircle2,
    HelpCircle,
    ChevronRight,
    ExternalLink,
    Shield,
    Sparkles,
} from 'lucide-react';

interface ServiceShowProps {
    service: Service;
    otherServices: Service[];
    relatedProjects: Project[];
}

export default function Show({
    service,
    otherServices,
    relatedProjects,
}: ServiceShowProps) {
    const isSecurityService = service.slug.includes('security') || service.slug.includes('cyber');

    return (
        <PublicLayout>
            <Head>
                <title>{service.meta_title || `${service.name} | Sheba Solutions`}</title>
                <meta
                    name="description"
                    content={service.meta_description || service.description}
                />
            </Head>

            {/* Service Header */}
            <section className="relative overflow-hidden pt-12 pb-20 border-b border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl space-y-4">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Link href="/services" className="hover:text-amber-500">Services</Link>
                            <span>/</span>
                            <span className="text-amber-500 font-medium">{service.name}</span>
                        </div>

                        <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Enterprise Capability
                        </Badge>

                        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {service.name}
                        </h1>

                        <p className="text-xl font-medium text-amber-600 dark:text-amber-400">
                            {service.tagline}
                        </p>

                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                            {service.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-4">
                            <Link href={`/quote-calculator?service=${encodeURIComponent(service.name)}`}>
                                <Button size="lg" className="shadow-lg shadow-amber-500/20">
                                    <Calculator className="w-4 h-4 mr-2" />
                                    Calculate Project Cost
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" size="lg">
                                    Consult an Architect
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Threat Map Visualizer (shown conditionally on cyber security service) */}
            {isSecurityService && (
                <section className="py-12 bg-slate-950 border-b border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-8">
                            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">
                                Live Threat Telemetry Engine
                            </span>
                            <h2 className="text-2xl font-bold text-white mt-1">
                                Simulated East Africa Zero-Trust Attack Surface
                            </h2>
                        </div>
                        <CyberThreatMap />
                    </div>
                </section>
            )}

            {/* Detailed Features */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-12">
                        <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            System Specifications
                        </Badge>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                            What We Architect & Deliver
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {service.features && service.features.map((feat, idx) => (
                            <Card key={idx} className="p-6 space-y-3 hover:border-amber-500/40 transition">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {feat.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {feat.description}
                                </p>
                            </Card>
                        ))}
                    </div>

                    {/* Tech Stack Bar */}
                    {service.tech_stack && service.tech_stack.length > 0 && (
                        <div className="mt-16 p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                                Typical Technology Stack & Runtime Environments
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {service.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-mono text-xs font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Related Case Studies */}
            {relatedProjects && relatedProjects.length > 0 && (
                <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Related Enterprise Deployments
                            </h2>
                            <Link href="/portfolio" className="text-sm font-medium text-amber-500 hover:text-amber-400">
                                View all portfolio
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {relatedProjects.map((proj) => (
                                <Card key={proj.id} className="p-6 space-y-4 hover:border-amber-500/40 transition">
                                    <div className="flex items-center justify-between">
                                        <Badge variant="default" className="text-xs capitalize">
                                            {proj.category}
                                        </Badge>
                                        <span className="text-xs text-slate-500">
                                            Client: {proj.client_name}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {proj.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        {proj.excerpt}
                                    </p>
                                    <div className="pt-2">
                                        <Link href={`/portfolio/${proj.slug}`}>
                                            <Button variant="outline" size="sm">
                                                Read Case Study
                                                <ChevronRight className="w-4 h-4 ml-1" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
                <section className="py-20 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                                Clarity & Delivery
                            </Badge>
                            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                Frequently Asked Questions
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {service.faqs.map((faq, idx) => (
                                <Card key={idx} className="p-6">
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-start gap-2">
                                        <HelpCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                                        <span>{faq.question}</span>
                                    </h3>
                                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 pl-7 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Bottom CTA */}
            <section className="py-16 bg-slate-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-2xl sm:text-3xl font-bold">
                        Ready to deploy {service.name} for your organization?
                    </h2>
                    <p className="mt-2 text-slate-300 text-sm sm:text-base">
                        Get an immediate indicative quote or book a technical discovery call with our lead architects.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                        <Link href={`/quote-calculator?service=${encodeURIComponent(service.name)}`}>
                            <Button size="lg">
                                <Calculator className="w-4 h-4 mr-2" />
                                Calculate Cost
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="text-white border-slate-700 hover:bg-slate-800">
                                Contact Engineering Team
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
