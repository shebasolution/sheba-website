import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { NeuralOrb } from '@/components/3d/NeuralOrb';
import { ServicesExplorer } from '@/components/public/ServicesExplorer';
import { DeviceMockup } from '@/components/public/DeviceMockup';
import { ProcessTimeline } from '@/components/public/ProcessTimeline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Service, Project, Testimonial, ClientLogo, Post } from '@/types';
import {
    ArrowRight,
    Calculator,
    ShieldCheck,
    Cpu,
    Zap,
    Lock,
    Users,
    CheckCircle2,
    Star,
    ExternalLink,
    ChevronRight,
    Sparkles,
} from 'lucide-react';

interface HomeProps {
    services: Service[];
    featuredProjects: Project[];
    testimonials: Testimonial[];
    clients: ClientLogo[];
    latestPosts: Post[];
    heroBlock?: {
        badge?: string;
        title?: string;
        subtitle?: string;
    };
    statsBlock?: Array<{ value: string; label: string }>;
}

const rotatingTaglines = [
    'Enterprise ERP Platforms',
    'Autonomous Agentic AI',
    'Custom Software Systems',
    'Zero-Trust Cyber Architectures',
    'Predictive Data Analytics',
];

export default function Home({
    services,
    featuredProjects,
    testimonials,
    clients,
    latestPosts,
    heroBlock,
    statsBlock,
}: HomeProps) {
    const [taglineIndex, setTaglineIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length);
        }, 3200);
        return () => clearInterval(interval);
    }, []);

    const stats = statsBlock || [
        { value: '45+', label: 'Enterprise Systems' },
        { value: '99.98%', label: 'Average Uptime' },
        { value: '$14M+', label: 'Annual Transactions' },
        { value: '100%', label: 'Code Ownership' },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>Sheba Solutions | Intelligent Software, ERP & Agentic AI</title>
                <meta
                    name="description"
                    content="Sheba Solutions engineers bespoke enterprise software platforms, ERP systems, and autonomous Agentic AI workflows for growing businesses."
                />
            </Head>

            {/* 1. HERO SECTION */}
            <section className="relative overflow-hidden pt-8 pb-20 md:pt-16 md:pb-28">
                {/* Background ambient glowing orbs */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 dark:bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Left Content */}
                        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
                            {/* Live Badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 dark:bg-brand-500/15 border border-brand-500/20 text-brand-700 dark:text-brand-300 text-xs sm:text-sm font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                                </span>
                                <span>{heroBlock?.badge || 'Intelligent Systems & Agentic AI'}</span>
                            </div>

                            {/* Main Title & Rotating Tagline */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                                We Engineer{' '}
                                <span className="relative inline-block gold-gradient-text">
                                    {rotatingTaglines[taglineIndex]}
                                </span>
                                <br />
                                for Growing Enterprises.
                            </h1>

                            {/* Subtitle */}
                            <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                {heroBlock?.subtitle ||
                                    'We engineer bespoke software platforms, enterprise ERPs, and autonomous Agentic AI workflows tailored for high-growth enterprises in East Africa and globally.'}
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                                <Link href="/quote-calculator" className="w-full sm:w-auto">
                                    <Button size="lg" variant="gold" className="w-full sm:w-auto group">
                                        <Calculator className="w-4 h-4 mr-2" />
                                        Calculate Project Cost
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link href="/services" className="w-full sm:w-auto">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                        Explore Solutions
                                    </Button>
                                </Link>
                            </div>

                            {/* Quick Trust Highlights */}
                            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span>100% Code Ownership</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span>Offline-First Architectures</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span>Enterprise SLA Guaranteed</span>
                                </div>
                            </div>
                        </div>

                        {/* Right 3D Visualizer */}
                        <div className="lg:col-span-5 flex justify-center items-center">
                            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                                {/* Decorative circular rings matching active theme brand color */}
                                <div
                                    className="absolute inset-0 rounded-full border border-dashed animate-spin-slow pointer-events-none"
                                    style={{ borderColor: 'var(--brand-glow, rgba(16, 127, 119, 0.25))' }}
                                />
                                <div
                                    className="absolute inset-8 rounded-full border pointer-events-none"
                                    style={{ borderColor: 'var(--brand-200, rgba(16, 127, 119, 0.2))' }}
                                />
                                
                                {/* 3D Neural Orb */}
                                <NeuralOrb />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. CLIENT LOGO TRUST STRIP */}
            <section className="py-10 border-y border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-400 mb-6">
                        Trusted by industry leaders across Healthcare, Logistics, Education & Retail
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-75 dark:opacity-85">
                        {clients && clients.length > 0 ? (
                            clients.map((client) => (
                                <div
                                    key={client.id}
                                    className="flex items-center gap-2.5 grayscale hover:grayscale-0 transition duration-200"
                                >
                                    {client.logo_url ? (
                                        <div className="h-8 max-w-[140px] flex items-center justify-center">
                                            <img
                                                src={client.logo_url}
                                                alt={client.name}
                                                className="max-h-7 max-w-[130px] w-auto object-contain filter dark:brightness-110 drop-shadow-xs"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold text-sm">
                                            {client.name.charAt(0)}
                                        </div>
                                    )}
                                    <span className="font-semibold text-sm text-slate-700 dark:text-slate-300">
                                        {client.name}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <>
                                <span className="font-bold text-slate-700 dark:text-slate-300">Sheba Health Network</span>
                                <span className="font-bold text-slate-700 dark:text-slate-300">Addis Academy</span>
                                <span className="font-bold text-slate-700 dark:text-slate-300">Horn FinTech</span>
                                <span className="font-bold text-slate-700 dark:text-slate-300">Nile Freight & Logistics</span>
                                <span className="font-bold text-slate-700 dark:text-slate-300">Rift Valley Solar</span>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* 3. SERVICES EXPLORER BENTO */}
            <ServicesExplorer services={services} />

            {/* 4. FEATURED PORTFOLIO & DEVICE MOCKUPS */}
            <section className="py-20 bg-slate-50 dark:bg-[#070b16]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-3 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Engineering Showcase
                        </Badge>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Battle-Tested Solutions in Production
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
                            Explore our deployed enterprise products, custom ERP platforms, and agentic workflows.
                        </p>
                    </div>

                    <div className="space-y-16">
                        {featuredProjects && featuredProjects.length > 0 ? (
                            featuredProjects.slice(0, 3).map((project, idx) => (
                                <div
                                    key={project.id}
                                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                                        idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                    }`}
                                >
                                    {/* Left Case Study Description */}
                                    <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="default" className="capitalize text-xs">
                                                {project.category}
                                            </Badge>
                                            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                                                Client: {project.client_name}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                                            {project.title}
                                        </h3>

                                        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                                            {project.excerpt}
                                        </p>

                                        {/* Key Results Badges */}
                                        {project.results && project.results.length > 0 && (
                                            <div className="grid grid-cols-2 gap-3 pt-2">
                                                {project.results.map((res, rIdx) => (
                                                    <div
                                                        key={rIdx}
                                                        className="p-3 rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20"
                                                    >
                                                        <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
                                                            {res.metric}
                                                        </div>
                                                        <div className="text-xs text-slate-600 dark:text-slate-400">
                                                            {res.label}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Tech Stack Tags */}
                                        <div className="flex flex-wrap gap-1.5 pt-2">
                                            {project.tech_stack &&
                                                project.tech_stack.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-2 py-0.5 text-xs rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                        </div>

                                        <div className="pt-2">
                                            <Link href={`/portfolio/${project.slug}`}>
                                                <Button variant="outline" size="sm" className="group">
                                                    Read Full Case Study
                                                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Right Device Frame Showcase */}
                                    <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                                        <DeviceMockup
                                            type="browser"
                                            title={project.title}
                                            url={`https://${project.slug}.shebasolutions.com`}
                                        >
                                            <div className="p-6 bg-slate-900 text-slate-100 min-h-[220px] flex flex-col justify-between">
                                                <div>
                                                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                                                        <span className="text-xs font-mono text-amber-400">
                                                            SYSTEM ACTIVE // v2.4
                                                        </span>
                                                        <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                                                            99.98% Latency 42ms
                                                        </span>
                                                    </div>
                                                    <div className="mt-4 space-y-2">
                                                        <div className="text-sm font-semibold text-white">
                                                            {project.client_name} Production Dashboard
                                                        </div>
                                                        <p className="text-xs text-slate-400 line-clamp-3">
                                                            {project.solution}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800">
                                                    <span>Offline-First Enabled</span>
                                                    <span className="text-amber-400 font-medium">Enterprise Tier</span>
                                                </div>
                                            </div>
                                        </DeviceMockup>
                                    </div>
                                </div>
                            ))
                        ) : null}
                    </div>

                    <div className="text-center mt-12">
                        <Link href="/portfolio">
                            <Button size="lg" variant="outline">
                                View All Case Studies & Projects
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 5. THE SHEBA ADVANTAGE (WHY SHEBA) */}
            <section className="py-20 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-3 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            The Sheba Architecture
                        </Badge>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Engineered for Autonomy, Resilience & Scale
                        </h2>
                        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
                            We combine deep historical wisdom with bleeding-edge cybernetic precision to build software that outlasts market shifts.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Card className="p-6 space-y-4 hover:border-amber-500/40 transition">
                            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                                <Cpu className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                100% Code Ownership
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                You own every single line of code, Docker container, database schema, and pipeline. Zero proprietary vendor lock-in.
                            </p>
                        </Card>

                        <Card className="p-6 space-y-4 hover:border-amber-500/40 transition">
                            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                                <Zap className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Sub-Second & Offline-First
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Built for African network dynamics with SQLite/IndexedDB background sync, low bandwidth usage, and sub-second UI response.
                            </p>
                        </Card>

                        <Card className="p-6 space-y-4 hover:border-amber-500/40 transition">
                            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Zero-Trust Cyber Security
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                OWASP-compliant architecture, encrypted TOTP 2FA, granular role-based access control, and complete audit logging out of the box.
                            </p>
                        </Card>

                        <Card className="p-6 space-y-4 hover:border-amber-500/40 transition">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                                <Sparkles className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Agentic AI Built-In
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Autonomous multi-agent coordination, document intelligence, intelligent predictive alerts, and natural language ERP reporting.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* 6. 5-STEP ENGINEERING PROCESS */}
            <ProcessTimeline />

            {/* 7. STATS & METRICS */}
            <section className="py-16 bg-gradient-to-br from-amber-500/10 via-slate-900/40 to-slate-950 border-y border-amber-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="space-y-2">
                                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-500 dark:text-amber-400 tracking-tight">
                                    {stat.value}
                                </div>
                                <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. CLIENT TESTIMONIALS */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-3 text-amber-600 dark:text-amber-400 border-amber-500/30">
                            Client Impact
                        </Badge>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Endorsed by Enterprise Leaders
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials && testimonials.length > 0 ? (
                            testimonials.map((test) => (
                                <Card
                                    key={test.id}
                                    className="p-6 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition"
                                >
                                    <div className="space-y-3">
                                        <div className="flex gap-1 text-amber-400">
                                            {[...Array(test.rating || 5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                                            "{test.quote}"
                                        </p>
                                    </div>
                                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-bold text-amber-500">
                                            {test.client_name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm text-slate-900 dark:text-white">
                                                {test.client_name}
                                            </div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                                {test.client_title}, {test.company_name}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            ))
                        ) : null}
                    </div>
                </div>
            </section>

            {/* 9. LATEST BLOG POSTS */}
            <section className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div>
                            <Badge variant="outline" className="mb-3 text-amber-600 dark:text-amber-400 border-amber-500/30">
                                Engineering Journal
                            </Badge>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                                Insights & Technical Perspectives
                            </h2>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <Link href="/blog">
                                <Button variant="outline" size="sm">
                                    Browse All Articles
                                    <ArrowRight className="w-4 h-4 ml-1.5" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {latestPosts && latestPosts.length > 0 ? (
                            latestPosts.map((post) => (
                                <Card
                                    key={post.id}
                                    className="overflow-hidden flex flex-col justify-between hover:border-amber-500/40 transition group"
                                >
                                    <div className="p-6 space-y-3">
                                        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                                            <Badge variant="default" className="text-[11px] capitalize">
                                                {post.category}
                                            </Badge>
                                            <span>{post.reading_time_minutes} min read</span>
                                        </div>
                                        <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                                            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                    <div className="p-6 pt-0">
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="text-xs font-semibold text-amber-500 hover:text-amber-400 inline-flex items-center gap-1"
                                        >
                                            Read Article
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </Card>
                            ))
                        ) : null}
                    </div>
                </div>
            </section>

            {/* 10. HIGH IMPACT BOTTOM CTA */}
            <section className="py-20 relative overflow-hidden bg-slate-900 dark:bg-slate-950 text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
                    <Badge variant="outline" className="border-amber-500/40 text-amber-400">
                        Start Your Architecture
                    </Badge>
                    <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                        Ready to Build Mission-Critical Software for Your Business?
                    </h2>
                    <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
                        Whether you need a full enterprise ERP, autonomous agentic workflow, or offline-first mobile platform, our engineering directors are ready.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/quote-calculator">
                            <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-amber-500/20">
                                <Calculator className="w-4 h-4 mr-2" />
                                Instant Cost Estimator
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-slate-700 hover:bg-slate-800">
                                Schedule Engineering Discovery
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
