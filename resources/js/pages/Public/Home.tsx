import React, { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Announcement, ClientLogo, PageProps, Product, Service, Testimonial } from '@/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProcessTimeline } from '@/components/public/ProcessTimeline';
import { ProductVisual } from '@/components/public/ProductVisual';
import { ClientMarquee } from '@/components/public/ClientMarquee';
import { NeuralOrb } from '@/components/3d/NeuralOrb';
import {
    ArrowRight,
    CheckCircle2,
    Code2,
    Smartphone,
    Layers,
    BrainCircuit,
    Compass,
    Network,
    ShieldCheck,
    Users,
    Cpu,
    Star,
    Bot,
    Megaphone,
} from 'lucide-react';

interface StatItem {
    value: string;
    label: string;
    suffix?: string;
}

interface HomeProps {
    services: Service[];
    featuredProducts: Product[];
    testimonials: Testimonial[];
    clients: ClientLogo[];
    announcements?: Announcement[];
    heroBlock: Record<string, any>;
    introBlock: Record<string, any>;
    whyShebaBlock: Record<string, any>;
    statsBlock?: StatItem[];
    meta?: {
        title?: string;
        description?: string;
    };
}

const serviceIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Code2,
    Smartphone,
    Layers,
    BrainCircuit,
    Compass,
    Network,
};

export default function Home({
    services,
    featuredProducts,
    testimonials,
    clients,
    announcements = [],
    heroBlock,
    introBlock,
    whyShebaBlock,
    statsBlock = [],
    meta,
}: HomeProps) {
    const { company } = usePage<PageProps>().props;
    const isTypewriter = company?.hero_typewriter_effect !== false;
    const aiEnabled = company?.ai_enabled !== false;

    const rotatingTaglines = [
        'Custom Software Systems',
        'ERP & Odoo Solutions',
        'AI & Business Automation',
        'Web & Mobile Platforms',
    ];

    const [taglineIndex, setTaglineIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (!isTypewriter) return;

        const currentPhrase = rotatingTaglines[taglineIndex] || '';
        if (!isDeleting && subIndex === currentPhrase.length) {
            const timeout = setTimeout(() => setIsDeleting(true), 2400);
            return () => clearTimeout(timeout);
        }

        if (isDeleting && subIndex === 0) {
            setIsDeleting(false);
            setTaglineIndex((prev) => (prev + 1) % rotatingTaglines.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
        }, isDeleting ? 28 : 60);

        return () => clearTimeout(timeout);
    }, [subIndex, isDeleting, taglineIndex, isTypewriter]);

    const activePhrase = isTypewriter
        ? (rotatingTaglines[taglineIndex] || '').substring(0, subIndex)
        : rotatingTaglines[0];

    const introHighlights: string[] = (introBlock?.highlights || 'Full source code ownership|Built for local & global realities|Dedicated post-launch support')
        .split('|')
        .map((s: string) => s.trim())
        .filter(Boolean);

    const pillars = [
        {
            icon: Cpu,
            title: 'Engineering Rigor & Clean Code',
            description: 'We build modular, maintainable architectures with automated tests, strong security hygiene, and full client ownership.',
        },
        {
            icon: Users,
            title: 'Deep Business Understanding',
            description: 'Before writing a single line of code, we map how your teams, branches, and compliance workflows operate in practice.',
        },
        {
            icon: ShieldCheck,
            title: 'Resilient & Practical Systems',
            description: 'Designed to stay fast and dependable under real-world operating conditions—whether cloud-hosted or on-premise.',
        },
        {
            icon: Layers,
            title: 'Long-Term Partnership',
            description: 'From initial discovery and deployment through staff onboarding and ongoing improvements, our team stands behind every release.',
        },
    ];

    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || 'Sheba Solutions | Software Development, ERP & Digital Transformation'}</title>
                <meta
                    name="description"
                    content={meta?.description || 'Sheba Solutions builds custom software, web and mobile applications, ERP and Odoo implementations, and practical AI solutions.'}
                />
            </Head>

            {/* Optional Published Announcement Banner */}
            {announcements && announcements.length > 0 && (
                <div className="bg-brand-500/[0.08] dark:bg-brand-500/15 border-b border-brand-500/20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-800 dark:text-slate-100 text-center">
                        <Megaphone className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
                        {announcements[0].badge && (
                            <span className="px-2 py-0.5 rounded-full bg-brand-500 text-[var(--brand-foreground,#ffffff)] font-semibold text-[10px] uppercase">
                                {announcements[0].badge}
                            </span>
                        )}
                        <span className="font-medium">{announcements[0].title}:</span>
                        <span className="text-slate-600 dark:text-slate-300">{announcements[0].summary}</span>
                        {announcements[0].link_url && (
                            <Link
                                href={announcements[0].link_url}
                                className="font-semibold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-0.5"
                            >
                                Learn more <ArrowRight className="h-3 w-3" />
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* 1. HERO SECTION */}
            <section className="relative overflow-hidden py-16 md:py-24 lg:py-28 hero-mesh border-b border-slate-200/70 dark:border-slate-800/80">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-55 dark:opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
                    aria-hidden="true"
                />
                <div
                    className="absolute -top-28 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20 dark:opacity-25 pointer-events-none"
                    style={{ backgroundColor: 'var(--brand-primary, #107f77)' }}
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Hero Copy */}
                        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-700 dark:text-brand-300 text-xs font-semibold">
                                <span className="h-2 w-2 rounded-full bg-brand-500" />
                                <span>{heroBlock?.badge || 'Software Engineering & Digital Transformation'}</span>
                            </div>

                            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                                We Engineer{' '}
                                <span
                                    className="inline-block font-extrabold"
                                    style={{ color: 'var(--brand-primary, #107f77)' }}
                                >
                                    {activePhrase}
                                    {isTypewriter && (
                                        <span
                                            className="inline-block w-[3px] h-[0.88em] ml-1.5 align-middle animate-pulse"
                                            style={{ backgroundColor: 'var(--brand-primary, #107f77)' }}
                                            aria-hidden="true"
                                        />
                                    )}
                                </span>
                                <br />
                                for Growing Enterprises.
                            </h1>

                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                {heroBlock?.subtitle ||
                                    'Sheba Solutions partners with businesses and organizations to design, build, and maintain reliable software systems, ERP and Odoo implementations, and practical AI solutions.'}
                            </p>

                            {/* Primary & Secondary CTAs */}
                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                                <Link href="/services" className="w-full sm:w-auto">
                                    <Button size="lg" variant="brandGradient" className="w-full sm:w-auto group rounded-xl">
                                        <span>
                                            {heroBlock?.cta_primary && !/calculate|cost|quote|estimate/i.test(heroBlock.cta_primary)
                                                ? heroBlock.cta_primary
                                                : 'Explore Our Services'}
                                        </span>
                                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Link href="/contact" className="w-full sm:w-auto">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl bg-white/80 dark:bg-slate-900/70">
                                        {heroBlock?.cta_secondary && !/calculate|cost|quote|estimate/i.test(heroBlock.cta_secondary)
                                            ? heroBlock.cta_secondary
                                            : 'Start a Project'}
                                    </Button>
                                </Link>
                            </div>

                            {aiEnabled && (
                                <div className="pt-1 flex justify-center lg:justify-start">
                                    <button
                                        type="button"
                                        onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                                        className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-pointer"
                                    >
                                        <Bot className="h-4 w-4 text-brand-500" />
                                        <span>Have a question? Chat with Sheba AI</span>
                                        <ArrowRight className="h-3 w-3" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Technology-Themed Visual */}
                        <div className="lg:col-span-5 flex justify-center items-center">
                            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
                                <div
                                    className="absolute inset-0 rounded-full border border-dashed animate-spin-slow pointer-events-none"
                                    style={{ borderColor: 'var(--brand-glow, rgba(16, 127, 119, 0.25))' }}
                                />
                                <div
                                    className="absolute inset-8 rounded-full border pointer-events-none"
                                    style={{ borderColor: 'var(--brand-200, rgba(16, 127, 119, 0.2))' }}
                                />
                                <NeuralOrb />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CLIENT TRUST MARQUEE */}
            <ClientMarquee clients={clients} trustText={heroBlock?.trust_text} />

            {/* 2. COMPANY INTRODUCTION */}
            <section className="py-20 lg:py-24 sheba-light-gradient relative overflow-hidden">
                <div
                    className="absolute right-0 top-0 w-80 h-80 sheba-dot-pattern opacity-35 dark:opacity-20 pointer-events-none [mask-image:radial-gradient(circle_at_top_right,black,transparent_75%)]"
                    aria-hidden="true"
                />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
                                {introBlock?.eyebrow || 'Who We Are'}
                            </span>
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                                {introBlock?.title || 'A Practical Technology Partner Built for Long-Term Impact'}
                            </h2>
                            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                                {introBlock?.description ||
                                    'Sheba Solutions is a software development and digital transformation company based in Addis Ababa, Ethiopia. We work closely with enterprises, institutions, and growing businesses to replace fragmented manual workflows with dependable, custom-engineered software and proven business platforms.'}
                            </p>
                            <div className="pt-2">
                                <Link href="/about">
                                    <Button variant="outline" className="group">
                                        <span>About Sheba Solutions</span>
                                        <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <Card className="p-6 sm:p-8 space-y-4 bg-white dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 sheba-card-interactive">
                                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                                    How We Deliver Value
                                </h3>
                                <ul className="space-y-3.5">
                                    {introHighlights.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                                            <CheckCircle2 className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </div>
                    </div>

                    {/* DB-Backed Performance & Scale Metrics */}
                    {statsBlock && statsBlock.length > 0 && (
                        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {statsBlock.map((stat, idx) => (
                                <Card
                                    key={`${stat.label}-${idx}`}
                                    className="p-6 text-center sheba-card-gradient border-brand-500/20 dark:border-slate-800 sheba-card-interactive"
                                >
                                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-700 dark:text-brand-400 tracking-tight tabular-nums">
                                        {stat.value}
                                        {stat.suffix || ''}
                                    </div>
                                    <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mt-1.5">
                                        {stat.label}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* 3. CORE SERVICES */}
            <section className="py-20 lg:py-24 bg-white dark:bg-[#070d1a] border-y border-slate-200/80 dark:border-slate-800/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                        <div className="max-w-2xl space-y-3">
                            <Badge variant="brand" className="text-xs">
                                What We Do
                            </Badge>
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Software &amp; Digital Transformation Services
                            </h2>
                            <p className="text-base text-slate-600 dark:text-slate-300">
                                Comprehensive engineering services tailored to streamline operations, modernize legacy tools, and help organizations scale with confidence.
                            </p>
                        </div>
                        <Link href="/services" className="shrink-0">
                            <Button variant="outline">
                                Explore All Services
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => {
                            const Icon = serviceIconMap[service.icon] || Code2;
                            return (
                                <Card
                                    key={service.id}
                                    className="p-7 flex flex-col justify-between bg-slate-50/60 dark:bg-slate-900/70 border-slate-200/90 dark:border-slate-800 sheba-card-interactive group"
                                >
                                    <div className="space-y-4">
                                        <div className="h-12 w-12 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-[var(--brand-foreground,#ffffff)] transition-colors">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <div>
                                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                <Link href={`/services/${service.slug}`}>{service.name}</Link>
                                            </h3>
                                            <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mt-1">
                                                {service.tagline}
                                            </p>
                                        </div>

                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="pt-6 mt-6 border-t border-slate-200/70 dark:border-slate-800">
                                        <Link
                                            href={`/services/${service.slug}`}
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors"
                                        >
                                            <span>Learn More</span>
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. FEATURED PRODUCTS */}
            <section className="py-20 lg:py-24 sheba-section-tint relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                        <div className="max-w-2xl space-y-3">
                            <Badge variant="brand" className="text-xs">
                                Our Platforms
                            </Badge>
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Featured Sheba Solutions Products
                            </h2>
                            <p className="text-base text-slate-600 dark:text-slate-300">
                                Ready-to-deploy business applications engineered for specific industries—backed by local support and flexible customization.
                            </p>
                        </div>
                        <Link href="/products" className="shrink-0">
                            <Button variant="outline">
                                View All Products
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {featuredProducts.map((product) => (
                            <Card
                                key={product.id}
                                className="overflow-hidden flex flex-col justify-between bg-white dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 sheba-card-interactive group"
                            >
                                <div>
                                    <ProductVisual product={product} className="h-52" />

                                    <div className="p-6 space-y-3">
                                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 block">
                                            {product.category}
                                        </span>
                                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                            <Link href={`/products/${product.slug}`}>{product.name}</Link>
                                        </h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                                            {product.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                    <Link href={`/products/${product.slug}`} className="w-full block">
                                        <Button
                                            variant="brandGradient"
                                            size="default"
                                            className="w-full justify-between rounded-xl px-5"
                                        >
                                            <span>View Product</span>
                                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. WHY CHOOSE SHEBA SOLUTIONS */}
            <section className="py-20 lg:py-24 bg-white dark:bg-[#070d1a] border-y border-slate-200/80 dark:border-slate-800/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                        <Badge variant="brand" className="text-xs">
                            {whyShebaBlock?.eyebrow || 'Why Choose Sheba Solutions'}
                        </Badge>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            {whyShebaBlock?.title || 'Engineering Discipline Meets Real Business Understanding'}
                        </h2>
                        <p className="text-base text-slate-600 dark:text-slate-300">
                            {whyShebaBlock?.subtitle ||
                                'We focus on building systems that your team can rely on every day—grounded in clear requirements, clean architecture, and responsive support.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {pillars.map((pillar) => {
                            const Icon = pillar.icon;
                            return (
                                <Card
                                    key={pillar.title}
                                    className="p-6 space-y-3.5 bg-slate-50/70 dark:bg-slate-900/75 border-slate-200/90 dark:border-slate-800 sheba-card-interactive group"
                                >
                                    <div className="h-11 w-11 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-[var(--brand-foreground,#ffffff)] transition-colors">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. OUR PROCESS */}
            <section className="py-20 lg:py-24 sheba-light-gradient">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                        <Badge variant="brand" className="text-xs">
                            Our Process
                        </Badge>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            From Idea to Dependable Production
                        </h2>
                        <p className="text-base text-slate-600 dark:text-slate-300">
                            A transparent, structured engineering methodology built around clear milestones and measurable progress.
                        </p>
                    </div>

                    <ProcessTimeline />
                </div>
            </section>

            {/* CLIENT TESTIMONIALS */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-20 bg-white dark:bg-[#070d1a] border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
                            <Badge variant="brand" className="text-xs">
                                Client Perspectives
                            </Badge>
                            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                What Partners Say About Working With Us
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {testimonials.map((test) => (
                                <Card key={test.id} className="p-6 flex flex-col justify-between space-y-4 bg-slate-50/70 dark:bg-slate-900/75 sheba-card-interactive">
                                    <div className="space-y-3">
                                        <div className="flex gap-1 text-brand-500">
                                            {[...Array(test.rating || 5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                            &ldquo;{test.quote}&rdquo;
                                        </p>
                                    </div>
                                    <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold text-xs">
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
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 7. CONTACT CTA */}
            <section className="relative overflow-hidden py-20 sheba-card-gradient border-t border-brand-500/20 dark:border-slate-800">
                <div
                    className="absolute inset-0 sheba-dot-pattern opacity-35 dark:opacity-20 pointer-events-none"
                    aria-hidden="true"
                />
                <div
                    className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ backgroundColor: 'var(--brand-primary, #107f77)' }}
                    aria-hidden="true"
                />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Ready to Discuss Your Business Requirements?
                    </h2>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        Whether you are launching a custom platform, planning an ERP or Odoo rollout, or exploring one of our products, let’s talk through what your organization needs.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/contact" className="w-full sm:w-auto">
                            <Button size="lg" variant="brandGradient" className="w-full sm:w-auto rounded-xl">
                                <span>Start a Project</span>
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Button>
                        </Link>
                        {aiEnabled && (
                            <Button
                                type="button"
                                variant="outline"
                                size="lg"
                                onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-ai-chat'))}
                                className="w-full sm:w-auto rounded-xl bg-white/80 dark:bg-slate-900/70"
                            >
                                <Bot className="w-4 h-4 mr-2 text-brand-500" />
                                <span>Chat with Sheba AI</span>
                            </Button>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
