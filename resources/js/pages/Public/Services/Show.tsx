import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PageProps, Project, Service } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowLeft,
    ArrowRight,
    Bot,
    CheckCircle2,
    HelpCircle,
    ChevronRight,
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
    const { company, navigation } = usePage<PageProps>().props;
    const aiEnabled = company?.ai_enabled !== false;
    const hasPortfolio = navigation?.hasPortfolio ?? false;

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
            <section className="relative overflow-hidden py-12 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-40 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>All Services</span>
                    </Link>

                    <div className="max-w-3xl space-y-4">
                        <Badge variant="brand" className="text-xs">
                            Sheba Solutions Service
                        </Badge>

                        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {service.name}
                        </h1>

                        <p className="text-lg sm:text-xl font-medium text-brand-600 dark:text-brand-400">
                            {service.tagline}
                        </p>

                        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                            {service.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3.5 pt-4">
                            <Link href={`/contact?interest=${encodeURIComponent(service.name)}`}>
                                <Button size="lg" variant="brandGradient" className="rounded-xl">
                                    <span>Start a Project</span>
                                    <ArrowRight className="w-4 h-4 ml-1.5" />
                                </Button>
                            </Link>

                            {aiEnabled && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="lg"
                                    onClick={() =>
                                        window.dispatchEvent(
                                            new CustomEvent('sheba:open-ai-chat', {
                                                detail: { prefill: `Tell me more about ${service.name}` },
                                            })
                                        )
                                    }
                                >
                                    <Bot className="w-4 h-4 mr-1.5 text-brand-500" />
                                    <span>Ask Sheba AI</span>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailed Features */}
            <section className="py-16 md:py-20 sheba-light-gradient">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-12 space-y-2">
                        <Badge variant="brand" className="text-xs">
                            Scope &amp; Deliverables
                        </Badge>
                        <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                            What We Deliver
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {service.features &&
                            service.features.map((feat, idx) => (
                                <Card key={idx} className="p-6 space-y-2.5 bg-white dark:bg-slate-900/75 sheba-card-interactive">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-4 h-4" />
                                        </div>
                                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                            {feat.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-10">
                                        {feat.description}
                                    </p>
                                </Card>
                            ))}
                    </div>

                    {service.tech_stack && service.tech_stack.length > 0 && (
                        <div className="mt-14 p-7 rounded-2xl sheba-card-gradient border border-brand-500/20 dark:border-slate-800 shadow-xs">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                                Technologies &amp; Platforms Used
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {service.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-mono text-xs font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Related Case Studies (if genuine records exist) */}
            {hasPortfolio && relatedProjects && relatedProjects.length > 0 && (
                <section className="py-16 bg-white dark:bg-[#070b16] border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                Related Work
                            </h2>
                            <Link href="/portfolio" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                                View portfolio
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {relatedProjects.map((proj) => (
                                <Card key={proj.id} className="p-6 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <Badge variant="default" className="text-xs capitalize">
                                            {proj.category}
                                        </Badge>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                            Client: {proj.client_name}
                                        </span>
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                        {proj.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        {proj.excerpt}
                                    </p>
                                    <div>
                                        <Link href={`/portfolio/${proj.slug}`}>
                                            <Button variant="brandGradient" size="sm" className="rounded-xl">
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
                <section className="py-16 md:py-20 sheba-light-gradient border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10 space-y-2">
                            <Badge variant="brand" className="text-xs">
                                Questions &amp; Answers
                            </Badge>
                            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                                Frequently Asked Questions
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {service.faqs.map((faq, idx) => (
                                <Card key={idx} className="p-6 bg-white dark:bg-slate-900/60">
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-start gap-2.5">
                                        <HelpCircle className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                                        <span>{faq.question}</span>
                                    </h3>
                                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 pl-7 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Other Services */}
            {otherServices && otherServices.length > 0 && (
                <section className="py-14 bg-white dark:bg-[#070b16] border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-6">
                            Other Services
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {otherServices.map((srv) => (
                                <Card key={srv.id} className="p-5 flex flex-col justify-between space-y-3 sheba-card-gradient sheba-card-interactive border-brand-500/15">
                                    <div>
                                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                                            {srv.name}
                                        </h3>
                                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                                            {srv.tagline}
                                        </p>
                                    </div>
                                    <Link
                                        href={`/services/${srv.slug}`}
                                        className="text-xs font-semibold text-brand-700 dark:text-brand-400 inline-flex items-center gap-1 hover:underline"
                                    >
                                        <span>Learn More</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Bottom CTA */}
            <section className="py-16 sheba-card-gradient text-center border-t border-brand-500/20 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        Interested in {service.name} for your organization?
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Share your requirements with our team and we will guide you toward the right approach.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-4">
                        <Link href={`/contact?interest=${encodeURIComponent(service.name)}`}>
                            <Button size="lg" variant="brandGradient" className="rounded-xl">
                                <span>Start a Project</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                        {aiEnabled && (
                            <Button
                                type="button"
                                variant="outline"
                                size="lg"
                                onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                                className="rounded-xl bg-white/80 dark:bg-slate-900/70"
                            >
                                <Bot className="w-4 h-4 mr-1.5 text-brand-500" />
                                <span>Chat with Sheba AI</span>
                            </Button>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
