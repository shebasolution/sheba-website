import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { TeamMember, ClientLogo } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ShieldCheck,
    Cpu,
    Compass,
    Sparkles,
    CheckCircle2,
    Globe,
    ExternalLink,
    ArrowRight,
    Calculator,
    Crown,
} from 'lucide-react';

interface AboutProps {
    team: TeamMember[];
    clients: ClientLogo[];
}

export default function About({ team, clients }: AboutProps) {
    const values = [
        {
            title: 'Sovereign Code Ownership',
            desc: 'Every repository, cloud pipeline, and database schema belongs 100% to our client. No proprietary traps, no recurring hostage licenses.',
            icon: <Cpu className="w-6 h-6 text-amber-500" />,
        },
        {
            title: 'Sub-Second African Resilience',
            desc: 'We engineer software that thrives under real infrastructure constraints—offline-first data caches, graceful degrade, and cellular optimization.',
            icon: <Compass className="w-6 h-6 text-cyan-500" />,
        },
        {
            title: 'Zero-Trust Cyber Rigor',
            desc: 'Security is not an afterthought bolt-on. From day zero, we bake in role-based RBAC, encrypted sessions, honeypots, and audited access controls.',
            icon: <ShieldCheck className="w-6 h-6 text-purple-500" />,
        },
        {
            title: 'Agentic Intelligence',
            desc: 'We bridge foundational software architectures with modern autonomous AI workflows to eliminate repetitive operational drudgery.',
            icon: <Sparkles className="w-6 h-6 text-amber-400" />,
        },
    ];

    const milestones = [
        {
            year: '2021',
            title: 'Inception in Addis Ababa',
            desc: 'Founded by a team of software architects dedicated to building world-class enterprise software with complete client sovereignty.',
        },
        {
            year: '2022',
            title: 'Healthcare & School ERPs',
            desc: 'Deployed high-stakes clinic management and education management systems serving over 25,000 active students and patients.',
        },
        {
            year: '2023',
            title: 'Pan-African & Global Expansion',
            desc: 'Expanded software deliveries across East Africa, Europe, and the Middle East, reaching over $10M in annual transactional throughput.',
        },
        {
            year: '2024+',
            title: 'Autonomous Agentic AI Labs',
            desc: 'Pioneered custom multi-agent LLM systems, intelligent document processing, and automated enterprise decision support engines.',
        },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>About Sheba Solutions | African Wisdom & Cybernetic Engineering</title>
                <meta
                    name="description"
                    content="Synthesizing African wisdom and celestial heritage with state-of-the-art enterprise software engineering and Agentic AI."
                />
            </Head>

            {/* Hero */}
            <section className="pt-12 pb-20 border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                    <Badge variant="outline" className="text-amber-600 dark:text-amber-400 border-amber-500/30">
                        Our Heritage & Mission
                    </Badge>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        African Wisdom.<br />Cybernetic Precision.
                    </h1>
                    <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        Named after the legendary Queen of Sheba whose trade routes and wisdom bridged civilizations, Sheba Solutions builds intelligent enterprise software that connects ambition with enduring technical mastery.
                    </p>
                </div>
            </section>

            {/* Origin Story Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-6 space-y-6">
                            <div className="inline-flex items-center gap-2 text-amber-500 font-semibold text-sm">
                                <Crown className="w-5 h-5" />
                                <span>The Queen of Sheba Ethos</span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                Why We Don't Build Disposable Software
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                Too much modern software is built on fragile hype, rented platforms, and closed ecosystems designed to keep business owners dependent.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                                At Sheba Solutions, we operate on enduring engineering principles. We believe that true enterprise systems must be fast, resilient under intermittent electricity and network connectivity, secure against modern cyber threats, and completely owned by the organization paying for them.
                            </p>
                            <div className="pt-2">
                                <Link href="/quote-calculator">
                                    <Button size="lg">
                                        <Calculator className="w-4 h-4 mr-2" />
                                        Estimate Your System Cost
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Visual Heritage Graphic Card */}
                        <div className="lg:col-span-6">
                            <Card className="p-8 bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-950 text-white border-amber-500/30 space-y-6">
                                <div className="text-xs font-mono text-amber-400 uppercase tracking-wider">
                                    // ARCHITECTURAL CREED
                                </div>
                                <blockquote className="text-xl sm:text-2xl font-serif italic text-amber-200">
                                    "Wisdom is profitable to direct. We craft tools that give leaders total sovereignty over their operational destiny."
                                </blockquote>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-amber-500/20 text-xs text-slate-300">
                                    <div>
                                        <span className="font-bold text-white block">HQ Coordinates</span>
                                        Addis Ababa, Bole Sub-City
                                    </div>
                                    <div>
                                        <span className="font-bold text-white block">Engineering Fleets</span>
                                        Full-Stack, AI, SecOps
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Architectural Values */}
            <section className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Our Core Principles
                        </Badge>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                            What Guides Every Architecture
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <Card key={i} className="p-6 space-y-4 hover:border-amber-500/40 transition">
                                <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                    {v.icon}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {v.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {v.desc}
                                </p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Company Timeline */}
            <section className="py-20 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Trajectory
                        </Badge>
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                            Milestones of Growth
                        </h2>
                    </div>

                    <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 md:before:left-1/2 before:w-0.5 before:bg-amber-500/20">
                        {milestones.map((m, idx) => (
                            <div
                                key={idx}
                                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                                    idx % 2 === 1 ? 'md:flex-row-reverse text-left md:text-right' : 'text-left'
                                }`}
                            >
                                <div className="md:w-1/2 pl-16 md:pl-0 md:pr-10">
                                    <span className="text-sm font-mono font-bold text-amber-500">
                                        {m.year}
                                    </span>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                                        {m.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                                        {m.desc}
                                    </p>
                                </div>
                                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-amber-500 border-4 border-slate-900 z-10" />
                                <div className="md:w-1/2 hidden md:block" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Members */}
            {team && team.length > 0 && (
                <section className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <Badge variant="outline" className="mb-2 text-amber-600 dark:text-amber-400 border-amber-500/30">
                                Engineering Leadership
                            </Badge>
                            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                                The Architects Behind Sheba
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {team.map((member) => (
                                <Card key={member.id} className="p-6 space-y-4 hover:border-amber-500/40 transition">
                                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-bold text-xl text-amber-500">
                                        {member.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                            {member.name}
                                        </h3>
                                        <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                                            {member.role}
                                        </p>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {member.bio}
                                    </p>
                                    <div className="flex items-center gap-3 pt-2 text-slate-400">
                                        {member.linkedin_url && (
                                            <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 inline-flex items-center gap-1 text-xs">
                                                <Globe className="w-4 h-4" />
                                                <span>LinkedIn</span>
                                            </a>
                                        )}
                                        {member.twitter_url && (
                                            <a href={member.twitter_url} target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 inline-flex items-center gap-1 text-xs">
                                                <ExternalLink className="w-4 h-4" />
                                                <span>Twitter/X</span>
                                            </a>
                                        )}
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
                        Work With Engineers Who Care About Your Long-Term Autonomy
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base">
                        Get an indicative breakdown for your custom software or ERP platform in under 2 minutes.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-4">
                        <Link href="/quote-calculator">
                            <Button size="lg">
                                <Calculator className="w-4 h-4 mr-2" />
                                Instant Cost Estimator
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="text-white border-slate-700 hover:bg-slate-800">
                                Start Discovery
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
