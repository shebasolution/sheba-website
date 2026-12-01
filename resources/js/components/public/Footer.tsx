import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Logo } from '@/components/shared/Logo';
import { PageProps } from '@/types';
import { Mail, Phone, MapPin, Send, Globe } from 'lucide-react';

const BrandLinkedInIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
);

const BrandXIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const BrandFacebookIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
    </svg>
);

const BrandGitHubIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
);

export function Footer() {
    const { company, navigation } = usePage<PageProps>().props;
    const companyName = company?.name || 'Sheba Solutions';
    const tagline = company?.tagline || 'Intelligent software for growing businesses. We design and engineer reliable software systems, ERP and Odoo implementations, and practical AI solutions.';
    const address = company?.address || 'Bole Sub-City, Addis Ababa, Ethiopia';
    const phone = company?.phone || '+251 911 000 000';
    const email = company?.email || 'contact@shebasolution.com';
    const social = company?.social || {};

    const hasPortfolio = navigation?.hasPortfolio ?? false;
    const services = navigation?.services ?? [];
    const products = navigation?.products ?? [];

    const socialLinks = [
        { label: 'LinkedIn', href: social.linkedin, icon: BrandLinkedInIcon },
        { label: 'Twitter / X', href: social.twitter, icon: BrandXIcon },
        { label: 'Facebook', href: social.facebook, icon: BrandFacebookIcon },
        { label: 'Telegram', href: social.telegram, icon: Send },
        { label: 'GitHub', href: social.github, icon: BrandGitHubIcon },
    ].filter((s) => Boolean(s.href && s.href.trim() !== ''));

    return (
        <footer className="border-t border-brand-500/15 sheba-footer-gradient text-slate-600 dark:text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
                    {/* Brand & Contact Overview */}
                    <div className="lg:col-span-4 space-y-4">
                        <Logo />
                        <p className="text-sm max-w-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {tagline}
                        </p>
                        <div className="pt-2 space-y-2.5 text-xs">
                            <div className="flex items-start gap-2.5">
                                <MapPin className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" />
                                <span>{address}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone className="h-4 w-4 text-brand-500 shrink-0" />
                                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                                    {phone}
                                </a>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Mail className="h-4 w-4 text-brand-500 shrink-0" />
                                <a href={`mailto:${email}`} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                                    {email}
                                </a>
                            </div>
                        </div>

                        {socialLinks.length > 0 && (
                            <div className="flex items-center gap-2 pt-2">
                                {socialLinks.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <a
                                            key={item.label}
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={item.label}
                                            title={item.label}
                                            className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                        >
                                            <Icon className="h-4 w-4" />
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Company Navigation */}
                    <div className="lg:col-span-2">
                        <h4 className="font-display text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Company
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">About Us</Link></li>
                            <li><Link href="/team" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Our Team</Link></li>
                            <li><Link href="/services" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Services</Link></li>
                            <li><Link href="/products" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Products</Link></li>
                            {hasPortfolio && (
                                <li><Link href="/portfolio" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Portfolio</Link></li>
                            )}
                            <li><Link href="/contact" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-3">
                        <h4 className="font-display text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Services
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {services.map((srv) => (
                                <li key={srv.slug}>
                                    <Link
                                        href={`/services/${srv.slug}`}
                                        className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                    >
                                        {srv.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div className="lg:col-span-3">
                        <h4 className="font-display text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Products
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {products.map((prod) => (
                                <li key={prod.slug}>
                                    <Link
                                        href={`/products/${prod.slug}`}
                                        className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                    >
                                        {prod.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
                    <p>© {new Date().getFullYear()} {companyName}. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
