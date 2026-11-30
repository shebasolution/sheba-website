import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PageProps, Project } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DeviceMockup } from '@/components/public/DeviceMockup';
import { ChevronRight } from 'lucide-react';

interface PortfolioIndexProps {
    projects: Project[];
    categories?: string[];
    currentCategory: string;
}

const categoryLabels: Record<string, string> = {
    all: 'All Projects',
    beauty: 'Beauty & Salons',
    healthcare: 'Healthcare & Clinics',
    education: 'Education & Schools',
    fitness: 'Fitness & Gyms',
    enterprise: 'Enterprise ERP',
    ai: 'Agentic AI',
    analytics: 'Data Analytics',
};

export default function Index({ projects, categories: dbCategories = [], currentCategory }: PortfolioIndexProps) {
    const { company } = usePage<PageProps>().props;
    const companyDomain = company?.domain || 'shebasolution.com';

    const categoryPills = [
        { label: 'All Projects', value: 'all' },
        ...dbCategories.map((cat) => ({
            value: cat,
            label:
                categoryLabels[cat] ||
                cat
                    .replace(/[-_]/g, ' ')
                    .replace(/\b\w/g, (l) => l.toUpperCase()),
        })),
    ];

    const handleCategoryClick = (cat: string) => {
        router.get('/portfolio', cat === 'all' ? {} : { category: cat }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>Portfolio & Case Studies | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Case studies and production systems built by Sheba Solutions across Healthcare, Education, Fitness, Salons, Enterprise ERP, and Agentic AI."
                />
            </Head>

            {/* Header */}
            <section className="relative overflow-hidden pt-12 pb-16 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        Production Deployments
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Proven Systems in the Wild
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Explore our real-world enterprise software deployments, mobile applications, and intelligent platforms driving measurable business growth.
                    </p>

                    {/* Filter Pills */}
                    <div className="pt-6 flex flex-wrap justify-center gap-2">
                        {categoryPills.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => handleCategoryClick(cat.value)}
                                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                                    currentCategory === cat.value
                                        ? 'bg-[var(--brand-primary,#107f77)] text-[var(--brand-foreground,#ffffff)] shadow-md'
                                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-brand-500'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20 sheba-light-gradient">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {projects.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-slate-500 dark:text-slate-400 text-lg">No projects found in this category.</p>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => handleCategoryClick('all')}
                            >
                                View All Categories
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project) => (
                                <Card
                                    key={project.id}
                                    className="overflow-hidden flex flex-col justify-between bg-white/95 dark:bg-slate-900/80 sheba-card-interactive group"
                                >
                                    <div>
                                        {/* Uniform Light Gradient Card Showcase Top */}
                                        <div className="p-4 sheba-card-gradient border-b border-brand-500/15 dark:border-slate-800 relative overflow-hidden">
                                            <div className="absolute inset-0 sheba-dot-pattern opacity-35 dark:opacity-20 pointer-events-none" aria-hidden="true" />
                                            <div className="relative z-10">
                                                <DeviceMockup
                                                    type="browser"
                                                    title={project.title}
                                                    url={project.live_url || companyDomain}
                                                >
                                                    <div className="p-4 bg-white/95 dark:bg-slate-950/90 text-slate-800 dark:text-slate-200 text-xs flex flex-col justify-between min-h-[118px]">
                                                        <div className="space-y-1">
                                                            <div className="font-display font-bold text-brand-700 dark:text-brand-400 truncate">
                                                                {project.client_name}
                                                            </div>
                                                            <div className="line-clamp-3 text-slate-600 dark:text-slate-400 leading-relaxed">
                                                                {project.solution}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </DeviceMockup>
                                            </div>
                                        </div>

                                        <div className="p-6 space-y-3">
                                            <div className="flex items-center justify-between text-xs">
                                                <Badge variant="brand" className="capitalize text-[11px]">
                                                    {project.category}
                                                </Badge>
                                                <span className="text-slate-600 dark:text-slate-400">
                                                    Client: {project.client_name}
                                                </span>
                                            </div>

                                            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                <Link href={`/portfolio/${project.slug}`}>
                                                    {project.title}
                                                </Link>
                                            </h2>

                                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                                                {project.excerpt}
                                            </p>

                                            {/* Results */}
                                            {project.results && project.results.length > 0 && (
                                                <div className="grid grid-cols-2 gap-2 pt-2">
                                                    {project.results.slice(0, 2).map((res, rIdx) => (
                                                        <div
                                                            key={rIdx}
                                                            className="p-2.5 rounded-xl bg-brand-500/[0.06] dark:bg-brand-500/12 border border-brand-500/20"
                                                        >
                                                            <div className="text-sm font-bold text-brand-600 dark:text-brand-400">
                                                                {res.metric}
                                                            </div>
                                                            <div className="text-[10px] text-slate-600 dark:text-slate-400 truncate">
                                                                {res.label}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Tech Stack */}
                                            {project.tech_stack && (
                                                <div className="flex flex-wrap gap-1 pt-2">
                                                    {project.tech_stack.slice(0, 3).map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="px-2 py-0.5 text-[10px] rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                        <Link href={`/portfolio/${project.slug}`} className="w-full block">
                                            <Button variant="brandGradient" size="default" className="w-full justify-between rounded-xl px-5">
                                                <span>Read Case Study</span>
                                                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
