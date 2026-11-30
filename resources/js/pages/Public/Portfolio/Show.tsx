import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PageProps, Project } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DeviceMockup } from '@/components/public/DeviceMockup';
import {
    ArrowRight,
    ExternalLink,
    CheckCircle2,
    Target,
    Layers,
    ChevronRight,
    Bot,
} from 'lucide-react';

interface PortfolioShowProps {
    project: Project;
    relatedProjects: Project[];
}

export default function Show({ project, relatedProjects }: PortfolioShowProps) {
    const { company } = usePage<PageProps>().props;
    const companyDomain = company?.domain || 'shebasolution.com';
    return (
        <PublicLayout>
            <Head>
                <title>{project.meta_title || `${project.title} Case Study | Sheba Solutions`}</title>
                <meta
                    name="description"
                    content={project.meta_description || project.excerpt}
                />
            </Head>

            {/* Header */}
            <section className="relative overflow-hidden pt-12 pb-16 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                        <Link href="/portfolio" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Portfolio</Link>
                        <span>/</span>
                        <span className="capitalize">{project.category}</span>
                        <span>/</span>
                        <span className="text-brand-600 dark:text-brand-400 font-semibold">{project.title}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 space-y-4">
                            <Badge variant="brand" className="capitalize text-xs">
                                {project.category} Case Study
                            </Badge>
                            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                {project.title}
                            </h1>
                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                                {project.excerpt}
                            </p>
                            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-600 dark:text-slate-400">
                                <div>
                                    <span className="font-semibold text-slate-900 dark:text-white">Client:</span>{' '}
                                    {project.client_name}
                                </div>
                                {project.live_url && (
                                    <a
                                        href={project.live_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-600 dark:text-brand-400 hover:underline font-semibold inline-flex items-center gap-1"
                                    >
                                        <span>Visit Live System</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Results Summary Box */}
                        <div className="lg:col-span-4">
                            <Card className="p-6 sheba-card-gradient border-brand-500/25 dark:border-slate-800 space-y-4 sheba-card-interactive">
                                <h3 className="text-xs uppercase tracking-wider font-bold text-brand-700 dark:text-brand-400">
                                    Quantified Business Impact
                                </h3>
                                <div className="space-y-3">
                                    {project.results && project.results.map((res, idx) => (
                                        <div key={idx} className="border-b border-brand-500/15 pb-2 last:border-0 last:pb-0">
                                            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                                                {res.metric}
                                            </div>
                                            <div className="text-xs text-slate-600 dark:text-slate-300">
                                                {res.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content & Interactive Mockup */}
            <section className="py-16 bg-white/95 dark:bg-[#070d1a]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Device Showcase Center */}
                    <div className="max-w-4xl mx-auto mb-16">
                        <DeviceMockup
                            type="browser"
                            title={`${project.title} - Production Interface`}
                            url={project.live_url || `${companyDomain}/portfolio/${project.slug}`}
                        >
                            <div className="p-8 sheba-card-gradient text-slate-900 dark:text-slate-100 min-h-[300px] flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between pb-4 border-b border-brand-500/15 dark:border-slate-800">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                                                LIVE PRODUCTION SYSTEM
                                            </span>
                                        </div>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                            Architecture: {project.category.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="mt-6 space-y-3">
                                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                            {project.client_name}
                                        </h3>
                                        <p className="text-sm text-slate-700 dark:text-slate-300 max-w-xl">
                                            {project.solution}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-brand-500/15 dark:border-slate-800 flex flex-wrap gap-2">
                                    {project.tech_stack && project.tech_stack.map((t) => (
                                        <span key={t} className="px-2.5 py-1 rounded-lg bg-white/85 dark:bg-slate-800/80 border border-brand-500/20 text-xs font-mono text-brand-700 dark:text-brand-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </DeviceMockup>
                    </div>

                    {/* Challenge vs Solution Narrative */}
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        <Card className="p-8 space-y-4 border-l-4 border-l-red-500/70">
                            <div className="flex items-center gap-2 text-red-500 font-bold text-sm">
                                <Target className="w-5 h-5" />
                                <span>The Commercial Challenge</span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {project.challenge}
                            </p>
                        </Card>

                        <Card className="p-8 space-y-4 border-l-4 border-l-emerald-500/70">
                            <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                                <CheckCircle2 className="w-5 h-5" />
                                <span>Our Engineering Solution</span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {project.solution}
                            </p>
                        </Card>
                    </div>

                    {/* Tech Stack Details */}
                    {project.tech_stack && (
                        <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-16">
                            <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-3">
                                Technology Stack & Components
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs text-slate-800 dark:text-slate-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Related Projects */}
            {relatedProjects && relatedProjects.length > 0 && (
                <section className="py-16 sheba-light-gradient border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                Related Deployments
                            </h2>
                            <Link href="/portfolio" className="text-sm text-brand-600 dark:text-brand-400 font-semibold hover:underline">
                                View all case studies
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {relatedProjects.map((p) => (
                                <Card key={p.id} className="p-6 space-y-3 sheba-card-interactive bg-white/95 dark:bg-slate-900/80">
                                    <Badge variant="brand" className="capitalize text-xs">
                                        {p.category}
                                    </Badge>
                                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                        {p.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        {p.excerpt}
                                    </p>
                                    <div className="pt-2">
                                        <Link href={`/portfolio/${p.slug}`}>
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

            {/* Bottom CTA */}
            <section className="py-16 sheba-card-gradient text-center border-t border-brand-500/20 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 space-y-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                        Looking to build a similar solution for your organization?
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
                        Share your requirements with our team and we will help plan the right solution.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-4">
                        <Link href={`/contact?interest=${encodeURIComponent(project.title)}`}>
                            <Button size="lg" variant="brandGradient" className="rounded-xl">
                                <span>Start a Project</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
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
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
