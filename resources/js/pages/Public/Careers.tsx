import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Briefcase,
    MapPin,
    Clock,
    Zap,
    Heart,
    Cpu,
    ArrowRight,
    CheckCircle2,
} from 'lucide-react';

interface Role {
    id: number;
    title: string;
    department: string;
    location: string;
    type: string;
    experience: string;
    description: string;
}

interface CareersProps {
    openRoles: Role[];
}

export default function Careers({ openRoles }: CareersProps) {
    const perks = [
        {
            title: 'High-Impact Enterprise Fleets',
            desc: 'Build systems that handle millions of dollars in real transactions for clinics, universities, and logistics hubs.',
            icon: <Zap className="w-5 h-5 text-amber-500" />,
        },
        {
            title: 'Continuous Mastery',
            desc: 'Dedicated hardware budgets, cloud sandbox environments, and company-sponsored research into Agentic AI and cyber security.',
            icon: <Cpu className="w-5 h-5 text-cyan-500" />,
        },
        {
            title: 'Modern Work Culture',
            desc: 'Hybrid-friendly offices in Bole, top-of-market compensation, flexible hours, and health coverage for you and your family.',
            icon: <Heart className="w-5 h-5 text-purple-500" />,
        },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>Careers & Culture | Sheba Solutions</title>
                <meta
                    name="description"
                    content="Join our engineering team building high-impact enterprise software and Agentic AI solutions for East Africa and the world."
                />
            </Head>

            {/* Header */}
            <section className="pt-12 pb-16 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Join Our Engineering Fleet
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Build Software That Endures
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
                        We are looking for thoughtful engineers, architects, and designers who take pride in crafting resilient, high-speed systems without shortcuts.
                    </p>
                </div>
            </section>

            {/* Perks */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {perks.map((p, idx) => (
                            <Card key={idx} className="p-6 space-y-3 hover:border-amber-500/40 transition">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                    {p.icon}
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    {p.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {p.desc}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Roles */}
            <section className="py-16 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-10">
                        <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Current Openings
                        </Badge>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                            Available Positions in Addis Ababa & Remote
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {openRoles.map((role) => (
                            <Card key={role.id} className="p-6 hover:border-amber-500/50 transition">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge variant="default" className="text-[11px]">
                                                {role.department}
                                            </Badge>
                                            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5" />
                                                {role.location}
                                            </span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                                <Clock className="w-3.5 h-3.5" />
                                                {role.type}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                            {role.title}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                                            {role.description}
                                        </p>
                                    </div>

                                    <div className="shrink-0">
                                        <Link href={`/contact?subject=${encodeURIComponent(`Application: ${role.title}`)}`}>
                                            <Button variant="outline" size="sm" className="w-full md:w-auto">
                                                <span>Apply for Role</span>
                                                <ArrowRight className="w-4 h-4 ml-1.5" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
