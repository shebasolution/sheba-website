import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { TeamMember, ClientLogo, PageProps } from '@/types';
import { toUrl } from '@/lib/url';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ShieldCheck,
    Cpu,
    Compass,
    Layers,
    ArrowRight,
    Bot,
    CheckCircle2,
} from 'lucide-react';

interface AboutProps {
    team: TeamMember[];
    clients: ClientLogo[];
    overviewBlock?: Record<string, any>;
    introBlock?: Record<string, any>;
    meta?: {
        title?: string;
        description?: string;
    };
}

export default function About({ team, overviewBlock, introBlock, meta }: AboutProps) {
    const { company } = usePage<PageProps>().props;
    const companyName = company?.name || 'Sheba Solutions';
    const address = company?.address || 'Bole Sub-City, Addis Ababa, Ethiopia';
    const aiEnabled = company?.ai_enabled !== false;

    const values = [
        {
            title: 'Full Client Ownership',
            desc: 'Organizations receive complete ownership of their custom repositories, database schemas, and system documentation.',
            icon: Cpu,
        },
        {
            title: 'Built for Real Operations',
            desc: 'We design dependable software that performs reliably across cloud servers, office networks, and varying connectivity.',
            icon: Compass,
        },
        {
            title: 'Security by Design',
            desc: 'Role-based permissions, validation, encryption, and audited access controls are built into every project from day one.',
            icon: ShieldCheck,
        },
        {
            title: 'Practical Innovation',
            desc: 'From ERP and Odoo workflows to grounded AI assistants, we adopt technology that delivers measurable operational clarity.',
            icon: Layers,
        },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || `About Us | ${companyName}`}</title>
                <meta
                    name="description"
                    content={meta?.description || `${companyName} is a software development and digital transformation company serving businesses and organizations.`}
                />
            </Head>

            {/* Header */}
            <section className="relative overflow-hidden py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        {overviewBlock?.badge || `About ${companyName}`}
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        {overviewBlock?.title || 'Engineering Software That Runs Essential Operations'}
                    </h1>
                    <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        {overviewBlock?.subtitle ||
                            'We combine modern software engineering with a deep understanding of how growing businesses operate across East Africa and international markets.'}
                    </p>
                </div>
            </section>

            {/* Company Overview & Mission */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-6 space-y-6">
                            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
                                {introBlock?.eyebrow || 'Our Approach'}
                            </span>
                            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                                Why Organizations Partner With {companyName}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                                {introBlock?.description ||
                                    'Too much business software relies on rigid templates or fragmented spreadsheets that slow teams down as organizations grow.'}
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                                At {companyName}, we take time to understand how your team works, then architect custom platforms, ERP and Odoo implementations, and focused business products that remain fast, secure, and maintainable for the long term.
                            </p>

                            <div className="pt-2 flex flex-wrap gap-3">
                                <Link href="/contact">
                                    <Button size="lg" variant="brand">
                                        <span>Start a Project</span>
                                        <ArrowRight className="w-4 h-4 ml-1.5" />
                                    </Button>
                                </Link>
                                <Link href="/services">
                                    <Button size="lg" variant="outline">
                                        Explore Our Services
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <Card className="p-8 sheba-card-gradient border-brand-500/25 dark:border-slate-800 shadow-lg space-y-6 sheba-card-interactive">
                                <div className="text-xs font-mono text-brand-700 dark:text-brand-400 uppercase tracking-wider font-semibold">
                                    // Engineering Principle
                                </div>
                                <blockquote className="text-xl sm:text-2xl font-display font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                                    &ldquo;{overviewBlock?.creed ||
                                        'Great software simplifies complex operations, stays dependable under real-world conditions, and gives organizations full control over their digital future.'}&rdquo;
                                </blockquote>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-brand-500/15 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                                    <div>
                                        <span className="font-bold text-slate-900 dark:text-white block mb-0.5">Headquarters</span>
                                        <span>{address}</span>
                                    </div>
                                    <div>
                                        <span className="font-bold text-slate-900 dark:text-white block mb-0.5">Core Focus</span>
                                        <span>Software, ERP &amp; Odoo, AI &amp; Digital Transformation</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-white dark:bg-[#070b16] border-y border-slate-200/80 dark:border-slate-800/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
                        <Badge variant="brand" className="text-xs">
                            Our Core Principles
                        </Badge>
                        <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                            What Guides Every Engagement
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v) => {
                            const Icon = v.icon;
                            return (
                                <Card key={v.title} className="p-6 space-y-4 bg-slate-50/70 dark:bg-slate-900/75 sheba-card-interactive group">
                                    <div className="w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-[var(--brand-foreground,#ffffff)] transition-colors">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                        {v.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {v.desc}
                                    </p>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Leadership / Team */}
            {team && team.length > 0 && (
                <section id="team" className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
                            <Badge variant="brand" className="text-xs">
                                Our Team
                            </Badge>
                            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                                The People Behind {companyName}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {team.map((member) => (
                                <Card key={member.id} className="p-6 space-y-4 bg-white dark:bg-slate-900/75 sheba-card-interactive">
                                    {member.photo_url ? (
                                        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-brand-500/20 bg-slate-100 dark:bg-slate-800">
                                            <img
                                                src={toUrl(member.photo_url)}
                                                alt={member.name}
                                                className="w-full h-full object-cover object-top"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center font-bold text-xl text-brand-600 dark:text-brand-400">
                                            {member.name.charAt(0)}
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                                            {member.name}
                                        </h3>
                                        <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mt-0.5">
                                            {member.role}
                                        </p>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {member.bio}
                                    </p>
                                </Card>
                            ))}
                        </div>

                        <div className="mt-10 text-center">
                            <Link href="/team">
                                <Button variant="outline" size="lg">
                                    <span>View Full Team</span>
                                    <ArrowRight className="w-4 h-4 ml-1.5" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Bottom CTA */}
            <section className="py-16 sheba-card-gradient border-t border-brand-500/20 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        Let’s Build Something Dependable Together
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Tell us about your organization’s goals or explore our software products and services.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                        <Link href="/contact">
                            <Button size="lg" variant="brandGradient" className="rounded-xl">
                                <span>Start a Project</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                        {aiEnabled && (
                            <Button
                                type="button"
                                size="lg"
                                variant="outline"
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
