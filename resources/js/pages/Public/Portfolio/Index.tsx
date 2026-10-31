import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Project } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DeviceMockup } from '@/components/public/DeviceMockup';
import {
    ArrowRight,
    ExternalLink,
    Filter,
    Layers,
    ChevronRight,
} from 'lucide-react';

interface PortfolioIndexProps {
    projects: Project[];
    currentCategory: string;
}

const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'Beauty & Salons', value: 'beauty' },
    { label: 'Healthcare & Clinics', value: 'healthcare' },
    { label: 'Education & Schools', value: 'education' },
    { label: 'Fitness & Gyms', value: 'fitness' },
    { label: 'Enterprise ERP', value: 'enterprise' },
    { label: 'Agentic AI', value: 'ai' },
    { label: 'Data Analytics', value: 'analytics' },
];

export default function Index({ projects, currentCategory }: PortfolioIndexProps) {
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
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Production Deployments
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Proven Systems in the Wild
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        Explore our real-world enterprise software deployments, mobile applications, and intelligent platforms driving measurable business growth.
                    </p>

                    {/* Filter Pills */}
                    <div className="pt-6 flex flex-wrap justify-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => handleCategoryClick(cat.value)}
                                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                                    currentCategory === cat.value
                                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-amber-500'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {projects.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-slate-500 text-lg">No projects found in this category.</p>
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
                                    className="overflow-hidden flex flex-col justify-between hover:border-amber-500/50 hover:shadow-xl transition group duration-200"
                                >
                                    <div>
                                        {/* Mockup Preview Top */}
                                        <div className="p-4 bg-slate-900 border-b border-slate-800">
                                            <DeviceMockup
                                                type={project.category === 'fitness' ? 'mobile' : 'browser'}
                                                title={project.title}
                                            >
                                                <div className="p-4 bg-slate-950 text-slate-200 text-xs flex flex-col justify-center min-h-[140px]">
                                                    <div className="font-bold text-amber-400 mb-1">
                                                        {project.client_name}
                                                    </div>
                                                    <div className="line-clamp-2 text-slate-400">
                                                        {project.solution}
                                                    </div>
                                                </div>
                                            </DeviceMockup>
                                        </div>

                                        <div className="p-6 space-y-3">
                                            <div className="flex items-center justify-between text-xs">
                                                <Badge variant="default" className="capitalize text-[11px]">
                                                    {project.category}
                                                </Badge>
                                                <span className="text-slate-600 dark:text-slate-400">
                                                    Client: {project.client_name}
                                                </span>
                                            </div>

                                            <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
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
                                                            className="p-2 rounded-lg bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20"
                                                        >
                                                            <div className="text-sm font-bold text-amber-600 dark:text-amber-400">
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

                                    <div className="p-6 pt-0 border-t border-slate-200 dark:border-slate-800">
                                        <Link href={`/portfolio/${project.slug}`} className="w-full block pt-4">
                                            <Button variant="outline" size="sm" className="w-full justify-between group-hover:border-amber-500">
                                                <span>Read Case Study</span>
                                                <ChevronRight className="w-4 h-4" />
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
