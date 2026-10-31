import React from 'react';
import { Link } from '@inertiajs/react';
import { Logo } from '@/components/shared/Logo';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#050811] text-slate-600 dark:text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand Column */}
                    <div className="lg:col-span-2 space-y-4">
                        <Logo />
                        <p className="text-sm max-w-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Intelligent software for growing businesses. We design and engineer enterprise-grade ERPs, autonomous agentic AI workflows, and resilient digital architectures.
                        </p>
                        <div className="pt-2 space-y-2 text-xs">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                                <span>Addis Ababa, Ethiopia (East Africa & International)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                                <a href="tel:+251911000000" className="hover:text-amber-500 transition-colors">+251 911 000 000</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                                <a href="mailto:contact@shebasolution.com" className="hover:text-amber-500 transition-colors">contact@shebasolution.com</a>
                            </div>
                        </div>
                    </div>

                    {/* Services Links */}
                    <div>
                        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Solutions
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/services/erp-systems" className="hover:text-amber-500 transition-colors">Sheba ERP</Link></li>
                            <li><Link href="/services/custom-software-solutions" className="hover:text-amber-500 transition-colors">Custom Software</Link></li>
                            <li><Link href="/services/ai-engineering" className="hover:text-amber-500 transition-colors">AI Engineering</Link></li>
                            <li><Link href="/services/agentic-ai-solutions" className="hover:text-amber-500 transition-colors">Agentic AI Solutions</Link></li>
                            <li><Link href="/services/cyber-security" className="hover:text-amber-500 transition-colors">Cyber Security</Link></li>
                            <li><Link href="/services/data-analytics" className="hover:text-amber-500 transition-colors">Data Analytics</Link></li>
                        </ul>
                    </div>

                    {/* Portfolio / Products */}
                    <div>
                        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Products
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/portfolio/sheba-pharmacy" className="hover:text-amber-500 transition-colors">Sheba Pharmacy</Link></li>
                            <li><Link href="/portfolio/sheba-school" className="hover:text-amber-500 transition-colors">Sheba School</Link></li>
                            <li><Link href="/portfolio/sheba-gym" className="hover:text-amber-500 transition-colors">Sheba Gym</Link></li>
                            <li><Link href="/portfolio/sheba-beauty-salon" className="hover:text-amber-500 transition-colors">Sheba Beauty Salon</Link></li>
                            <li><Link href="/portfolio" className="hover:text-amber-500 transition-colors">Corporate Websites</Link></li>
                        </ul>
                    </div>

                    {/* Company & Legal */}
                    <div>
                        <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                            Company
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
                            <li><Link href="/blog" className="hover:text-amber-500 transition-colors">Insights & Blog</Link></li>
                            <li><Link href="/careers" className="hover:text-amber-500 transition-colors">Careers</Link></li>
                            <li><Link href="/privacy" className="hover:text-amber-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-amber-500 transition-colors">Terms of Service</Link></li>
                            <li><Link href="/admin/login" className="text-amber-500 font-semibold inline-flex items-center gap-1 hover:underline">Admin Portal <ArrowUpRight className="h-3 w-3" /></Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
                    <p>© {new Date().getFullYear()} Sheba Solutions. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/cookies" className="hover:text-amber-500 transition-colors">Cookie Settings</Link>
                        <Link href="/design-system" className="hover:text-amber-500 font-mono transition-colors">Design Tokens</Link>
                        <span>Domain: shebasolution.com</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
