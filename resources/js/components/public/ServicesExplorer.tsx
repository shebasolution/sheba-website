import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Service } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
    ArrowRight,
    Layers,
    Code2,
    BrainCircuit,
    Bot,
    Shield,
    BarChart3,
    Megaphone,
    CheckCircle,
} from 'lucide-react';

interface ServicesExplorerProps {
    services: Service[];
}

export function ServicesExplorer({ services }: ServicesExplorerProps) {
    const [activeService, setActiveService] = useState<Service>(services[0] || null);

    const iconMap: Record<string, any> = {
        Layers,
        Code2,
        BrainCircuit,
        Bot,
        Shield,
        BarChart3,
        Megaphone,
    };

    if (!activeService && services.length > 0) {
        setActiveService(services[0]);
    }

    return (
        <div className="w-full">
            {/* Horizontal Scrollable Tabs on Mobile, Tab Bar on Desktop */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none sm:justify-center mb-8">
                {services.map((srv) => {
                    const Icon = iconMap[srv.icon] || Code2;
                    const isSelected = activeService?.id === srv.id;

                    return (
                        <button
                            key={srv.slug}
                            type="button"
                            onClick={() => setActiveService(srv)}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer',
                                isSelected
                                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 scale-102'
                                    : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
                            )}
                        >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span>{srv.name}</span>
                        </button>
                    );
                })}
            </div>

            {/* Active Service Showcase Card (Bento Style) */}
            {activeService && (
                <div className="rounded-3xl border border-slate-200/90 dark:border-amber-500/20 bg-white/90 dark:bg-[#0a0f1d]/90 p-6 sm:p-10 shadow-2xl backdrop-blur-2xl transition-all duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {/* Left: Content */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="gold" className="text-xs">
                                    Engineering Practice
                                </Badge>
                                {activeService.tech_stack?.slice(0, 3).map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-[11px] font-mono">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>

                            <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {activeService.name}
                            </h3>

                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                                {activeService.description}
                            </p>

                            {/* Key Features List */}
                            {activeService.features && activeService.features.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                    {activeService.features.slice(0, 4).map((f, i) => (
                                        <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                                            <CheckCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                                    {f.title}
                                                </h4>
                                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                                                    {f.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="pt-4 flex flex-wrap items-center gap-3">
                                <Button asChild variant="brandGradient" className="rounded-xl">
                                    <Link href={`/services/${activeService.slug}`}>
                                        View Service Details <ArrowRight className="h-4 w-4 ml-1" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" className="rounded-xl">
                                    <Link href={`/contact?interest=${encodeURIComponent(activeService.name)}`}>
                                        Start a Project
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* Right: Abstract Dynamic Graphic */}
                        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[280px] rounded-2xl sheba-card-gradient border border-brand-500/20 p-6 overflow-hidden">
                            {/* Decorative Grid Lines */}
                            <div className="absolute inset-0 sheba-dot-pattern opacity-40 dark:opacity-25 pointer-events-none" />

                            {/* Service Motif Centerpiece */}
                            <div className="relative z-10 flex flex-col items-center text-center p-6 rounded-2xl bg-white/90 dark:bg-slate-950/85 border border-brand-500/20 dark:border-slate-800 shadow-lg max-w-xs">
                                <div
                                    className="h-16 w-16 rounded-2xl text-white flex items-center justify-center shadow-lg mb-4"
                                    style={{
                                        background: 'linear-gradient(135deg, var(--brand-primary, #107f77) 0%, #06b6d4 100%)',
                                    }}
                                >
                                    {React.createElement(iconMap[activeService.icon] || Code2, { className: 'h-8 w-8' })}
                                </div>
                                <span className="text-xs font-bold font-mono text-brand-600 dark:text-brand-400 uppercase tracking-widest">
                                    {activeService.slug.replace(/-/g, ' ')}
                                </span>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-medium">
                                    {activeService.tagline}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
