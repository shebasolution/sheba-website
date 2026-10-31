import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Project } from '@/types';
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
    Calculator,
} from 'lucide-react';

interface PortfolioShowProps {
    project: Project;
    relatedProjects: Project[];
}

export default function Show({ project, relatedProjects }: PortfolioShowProps) {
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
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <Link href="/portfolio" className="hover:text-amber-500">Portfolio</Link>
                        <span>/</span>
                        <span className="capitalize">{project.category}</span>
                        <span>/</span>
                        <span className="text-amber-500 font-medium">{project.title}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 space-y-4">
                            <Badge variant="default" className="capitalize text-xs">
                                {project.category} Case Study
                            </Badge>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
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
                                        className="text-amber-500 hover:text-amber-400 font-semibold inline-flex items-center gap-1"
                                    >
                                        <span>Visit Live System</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Results Summary Box */}
                        <div className="lg:col-span-4">
                            <Card className="p-6 bg-amber-500/5 dark:bg-amber-500/10 border-amber-500/30 space-y-4">
                                <h3 className="text-xs uppercase tracking-wider font-bold text-amber-600 dark:text-amber-400">
                                    Quantified Business Impact
                                </h3>
                                <div className="space-y-3">
                                    {project.results && project.results.map((res, idx) => (
                                        <div key={idx} className="border-b border-amber-500/20 pb-2 last:border-0 last:pb-0">
                                            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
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
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Device Showcase Center */}
                    <div className="max-w-4xl mx-auto mb-16">
                        <DeviceMockup
                            type={project.category === 'fitness' ? 'mobile' : 'browser'}
                            title={`${project.title} - Production Interface`}
                            url={project.live_url || `https://${project.slug}.shebasolutions.com`}
                        >
                            <div className="p-8 bg-slate-900 text-slate-100 min-h-[300px] flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-xs font-mono text-emerald-400">
                                                LIVE PRODUCTION SYSTEM
                                            </span>
                                        </div>
                                        <span className="text-xs text-slate-400">
                                            Architecture: {project.category.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="mt-6 space-y-3">
                                        <h3 className="text-lg font-bold text-white">
                                            {project.client_name}
                                        </h3>
                                        <p className="text-sm text-slate-300 max-w-xl">
                                            {project.solution}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                                    {project.tech_stack && project.tech_stack.map((t) => (
                                        <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-xs font-mono text-amber-400">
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
                <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Related Deployments
                            </h2>
                            <Link href="/portfolio" className="text-sm text-amber-500 font-medium hover:text-amber-400">
                                View all case studies
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {relatedProjects.map((p) => (
                                <Card key={p.id} className="p-6 space-y-3 hover:border-amber-500/40 transition">
                                    <Badge variant="default" className="capitalize text-xs">
                                        {p.category}
                                    </Badge>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {p.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        {p.excerpt}
                                    </p>
                                    <div className="pt-2">
                                        <Link href={`/portfolio/${p.slug}`}>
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

            {/* Bottom CTA */}
            <section className="py-16 bg-slate-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-bold">
                        Need a system like {project.title}?
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base">
                        Get an estimated breakdown of cost, timeline, and architectural requirements.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-4">
                        <Link href="/quote-calculator">
                            <Button size="lg">
                                <Calculator className="w-4 h-4 mr-2" />
                                Calculate Similar Project Cost
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="text-white border-slate-700 hover:bg-slate-800">
                                Talk with an Architect
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
