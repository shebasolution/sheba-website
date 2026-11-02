import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Logo } from '@/components/shared/Logo';
import { ThemeToggle } from '@/components/public/ThemeToggle';
import { LanguageSwitcher } from '@/components/public/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/utils';
import {
    Menu,
    X,
    ChevronDown,
    Layers,
    Shield,
    Bot,
    BrainCircuit,
    BarChart3,
    Megaphone,
    Code2,
    ArrowRight,
    Search,
    Sparkles,
} from 'lucide-react';
import { isPathActive } from '@/lib/url';

export function Navbar() {
    const { url } = usePage();
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const services = [
        {
            title: 'Custom Software Solutions',
            slug: 'custom-software-solutions',
            description: 'Scalable web, mobile, and cloud platforms.',
            icon: Code2,
            badge: 'Core',
        },
        {
            title: 'ERP Systems',
            slug: 'erp-systems',
            description: 'Integrated enterprise resource planning for businesses.',
            icon: Layers,
            badge: 'Enterprise',
        },
        {
            title: 'AI Engineering',
            slug: 'ai-engineering',
            description: 'LLM integration, fine-tuning, and neural solutions.',
            icon: BrainCircuit,
            badge: 'Next-Gen',
        },
        {
            title: 'Agentic AI Solutions',
            slug: 'agentic-ai-solutions',
            description: 'Autonomous multi-agent workflows and task execution.',
            icon: Bot,
            badge: 'Breakthrough',
        },
        {
            title: 'Cyber Security',
            slug: 'cyber-security',
            description: 'Vulnerability audits, hardening, and threat mitigation.',
            icon: Shield,
            badge: 'Security',
        },
        {
            title: 'Data Analytics',
            slug: 'data-analytics',
            description: 'BI dashboards, predictive analytics, and data pipelines.',
            icon: BarChart3,
            badge: 'Intelligence',
        },
        {
            title: 'Digital Marketing',
            slug: 'digital-marketing',
            description: 'Growth marketing, search optimization, and brand campaigns.',
            icon: Megaphone,
            badge: 'Growth',
        },
    ];

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                scrolled
                    ? 'bg-white/95 dark:bg-[#070a10]/95 backdrop-blur-xl border-b border-slate-200/90 dark:border-slate-800/90 shadow-md'
                    : 'bg-white/85 dark:bg-[#070a10]/85 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 shadow-xs'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Left: Logo */}
                    <Logo />

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                        {/* Services Mega-Menu Trigger */}
                        <div
                            className="relative"
                            onMouseEnter={() => setServicesMenuOpen(true)}
                            onMouseLeave={() => setServicesMenuOpen(false)}
                        >
                            <Link
                                href="/services"
                                className={cn(
                                    'px-3 py-2 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors',
                                    isPathActive(url, '/services')
                                        ? 'text-amber-500 font-semibold'
                                        : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                                )}
                            >
                                {t('nav.services')}
                                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', servicesMenuOpen && 'rotate-180')} />
                            </Link>

                            {/* Mega Menu Dropdown */}
                            {servicesMenuOpen && (
                                <div className="absolute top-full -left-20 w-[640px] pt-2">
                                    <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl dark:border-amber-500/20 dark:bg-[#0b0f1d]/95 grid grid-cols-2 gap-4">
                                        {services.map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.slug}
                                                    href={`/services/${item.slug}`}
                                                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-all"
                                                >
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                                                        <Icon className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                                                                {item.title}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                        <div className="col-span-2 mt-2 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                                            <span className="text-slate-500 dark:text-slate-400">
                                                All systems custom-tailored for African & international markets
                                            </span>
                                            <Link href="/services" className="text-amber-500 font-semibold inline-flex items-center gap-1 hover:underline">
                                                Explore all services <ArrowRight className="h-3 w-3" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link
                            href="/portfolio"
                            className={cn(
                                'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                                isPathActive(url, '/portfolio')
                                    ? 'text-amber-500 font-semibold'
                                    : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                            )}
                        >
                            {t('nav.portfolio')}
                        </Link>

                        <Link
                            href="/about"
                            className={cn(
                                'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                                isPathActive(url, '/about')
                                    ? 'text-amber-500 font-semibold'
                                    : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                            )}
                        >
                            {t('nav.about')}
                        </Link>

                        <Link
                            href="/blog"
                            className={cn(
                                'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                                isPathActive(url, '/blog')
                                    ? 'text-amber-500 font-semibold'
                                    : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                            )}
                        >
                            {t('nav.blog')}
                        </Link>

                        <Link
                            href="/careers"
                            className={cn(
                                'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                                isPathActive(url, '/careers')
                                    ? 'text-amber-500 font-semibold'
                                    : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                            )}
                        >
                            {t('nav.careers')}
                        </Link>

                        <Link
                            href="/contact"
                            className={cn(
                                'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                                isPathActive(url, '/contact')
                                    ? 'text-amber-500 font-semibold'
                                    : 'text-slate-700 hover:text-amber-500 dark:text-slate-300 dark:hover:text-amber-400'
                            )}
                        >
                            {t('nav.contact')}
                        </Link>
                    </nav>

                    {/* Right: Quick actions, Theme, Lang, Quote CTA */}
                    <div className="hidden lg:flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new CustomEvent('sheba:open-command-palette'))}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer"
                            title="Open Command Palette (Ctrl+K / Cmd+K)"
                        >
                            <Search className="h-3.5 w-3.5" />
                            <span>Search</span>
                            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-mono dark:bg-slate-800">⌘K</kbd>
                        </button>

                        <LanguageSwitcher />
                        <ThemeToggle />

                        <Button asChild variant="gold" size="sm">
                            <Link href="/quote" className="inline-flex items-center gap-1.5">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>{t('nav.getQuote')}</span>
                            </Link>
                        </Button>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <div className="flex lg:hidden items-center gap-2">
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 cursor-pointer"
                            aria-label="Toggle navigation menu"
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Menu */}
            {isOpen && (
                <div className="lg:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 bg-white/95 dark:bg-[#070a10]/95 backdrop-blur-2xl z-40 overflow-y-auto px-6 py-6 border-t border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                            <LanguageSwitcher />
                            <Link href="/design-system" className="text-xs text-amber-500 font-mono hover:underline">
                                /design-system
                            </Link>
                        </div>

                        <div className="flex flex-col space-y-1">
                            <Link
                                href="/services"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.services')}
                            </Link>
                            <Link
                                href="/portfolio"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.portfolio')}
                            </Link>
                            <Link
                                href="/about"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.about')}
                            </Link>
                            <Link
                                href="/blog"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.blog')}
                            </Link>
                            <Link
                                href="/careers"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.careers')}
                            </Link>
                            <Link
                                href="/contact"
                                onClick={() => setIsOpen(false)}
                                className="px-3 py-3 text-base font-semibold rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60"
                            >
                                {t('nav.contact')}
                            </Link>
                        </div>
                    </div>

                    <div className="pt-6 space-y-3 pb-8">
                        <div className="flex items-center justify-between py-2 border-y border-slate-200 dark:border-slate-800">
                            <span className="text-xs font-semibold text-slate-500">Theme & Language</span>
                            <div className="flex items-center gap-2">
                                <ThemeToggle />
                                <LanguageSwitcher />
                            </div>
                        </div>

                        <Button asChild variant="gold" size="lg" className="w-full">
                            <Link href="/quote" onClick={() => setIsOpen(false)}>
                                <Sparkles className="h-4 w-4" />
                                {t('nav.getQuote')}
                            </Link>
                        </Button>
                        <div className="text-center">
                            <Link href="/admin/login" className="text-xs text-slate-500 dark:text-slate-400 hover:text-amber-500">
                                Staff Portal / Admin Login
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
