import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Service } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ArrowRight,
    Calculator,
    CheckCircle2,
    Layers,
    Code2,
    BrainCircuit,
    Bot,
    Shield,
    BarChart3,
    Sparkles,
} from 'lucide-react';

interface ServicesIndexProps {
    services: Service[];
}

const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers className="w-7 h-7" />,
    Code2: <Code2 className="w-7 h-7" />,
    BrainCircuit: <BrainCircuit className="w-7 h-7" />,
    Bot: <Bot className="w-7 h-7" />,
    Shield: <Shield className="w-7 h-7" />,
    BarChart3: <BarChart3 className="w-7 h-7" />,
};

export default function Index({ services }: ServicesIndexProps) {
    return (
        <PublicLayout>
            <Head>
                <title>Enterprise Software & AI Engineering Services | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Explore our full engineering capabilities: Enterprise ERPs, Bespoke Software, Autonomous Agentic AI, Zero-Trust Cyber Security, and Big Data Analytics."
                />
            </Head>

            {/* Header */}
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Capabilities & Specializations
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Engineered for High-Stakes Operations
                    </h1>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        From mission-critical ERP platforms to autonomous agentic intelligence, we build production software tailored to your specific commercial workflows.
                    </p>
                    <div className="pt-2">
                        <Link href="/quote-calculator">
                            <Button size="lg" className="shadow-lg shadow-amber-500/20">
                                <Calculator className="w-4 h-4 mr-2" />
                                Instant Cost Estimator
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Service Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Card
                                key={service.id}
                                className="flex flex-col justify-between p-8 hover:border-amber-500/50 hover:shadow-xl transition group duration-200"
                            >
                                <div className="space-y-5">
                                    <div className="flex items-center justify-between">
                                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform">
                                            {iconMap[service.icon] || <Sparkles className="w-7 h-7" />}
                                        </div>
                                        <span className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                                            0{service.sort_order}
                                        </span>
                                    </div>

                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                                            <Link href={`/services/${service.slug}`}>{service.name}</Link>
                                        </h2>
                                        <p className="text-xs font-medium text-amber-600 dark:text-amber-400 mt-1">
                                            {service.tagline}
                                        </p>
                                    </div>

                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Feature Bullets */}
                                    {service.features && service.features.length > 0 && (
                                        <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                                            {service.features.slice(0, 3).map((feat, fIdx) => (
                                                <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                                    <span>{feat.title}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Tech Stack Pills */}
                                    {service.tech_stack && service.tech_stack.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-2">
                                            {service.tech_stack.slice(0, 4).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2 py-0.5 text-[11px] rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
                                    <Link href={`/services/${service.slug}`} className="w-full block">
                                        <Button variant="outline" className="w-full justify-between group-hover:border-amber-500">
                                            <span>Explore Architecture</span>
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
