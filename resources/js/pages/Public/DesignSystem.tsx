import React from 'react';
import { Head } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Shield, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function DesignSystem() {
    const goldTokens = [
        { name: 'Gold 50', hex: '#FFFBEB', class: 'bg-[#FFFBEB] text-slate-900' },
        { name: 'Gold 100', hex: '#FEF3C7', class: 'bg-[#FEF3C7] text-slate-900' },
        { name: 'Gold 200', hex: '#FDE68A', class: 'bg-[#FDE68A] text-slate-900' },
        { name: 'Gold 300', hex: '#FCD34D', class: 'bg-[#FCD34D] text-slate-900' },
        { name: 'Gold 400', hex: '#FBBF24', class: 'bg-[#FBBF24] text-slate-950' },
        { name: 'Gold 500 (Primary)', hex: '#F59E0B', class: 'bg-[#F59E0B] text-slate-950 font-bold' },
        { name: 'Gold 600 (Amber)', hex: '#D97706', class: 'bg-[#D97706] text-white font-bold' },
        { name: 'Gold 700', hex: '#B45309', class: 'bg-[#B45309] text-white' },
        { name: 'Gold 800', hex: '#92400E', class: 'bg-[#92400E] text-white' },
        { name: 'Gold 900', hex: '#78350F', class: 'bg-[#78350F] text-white' },
    ];

    const obsidianTokens = [
        { name: 'Obsidian 950 (Canvas Dark)', hex: '#050811', class: 'bg-[#050811] text-white border border-slate-800' },
        { name: 'Obsidian 900 (Surface Dark)', hex: '#0A0F1D', class: 'bg-[#0A0F1D] text-white border border-slate-800' },
        { name: 'Obsidian 850 (Card Elevated)', hex: '#0F1629', class: 'bg-[#0F1629] text-white border border-slate-800' },
        { name: 'Obsidian 800 (Divider/Border)', hex: '#151E36', class: 'bg-[#151E36] text-white border border-slate-700' },
        { name: 'Obsidian 700', hex: '#1E293B', class: 'bg-[#1E293B] text-white' },
    ];

    const cyanTokens = [
        { name: 'Cyber Cyan 400', hex: '#22D3EE', class: 'bg-[#22D3EE] text-slate-950 font-bold' },
        { name: 'Cyber Cyan 500 (AI/Data)', hex: '#06B6D4', class: 'bg-[#06B6D4] text-white font-bold' },
        { name: 'Cyber Cyan 600', hex: '#0891B2', class: 'bg-[#0891B2] text-white' },
    ];

    return (
        <PublicLayout>
            <Head title="Design System & Brand Tokens - Sheba Solutions" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                {/* Header */}
                <div className="max-w-3xl mb-12">
                    <Badge variant="gold" className="mb-3">
                        <Sparkles className="h-3.5 w-3.5 mr-1" /> Core Identity
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Sheba Design System & Tokens
                    </h1>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                        Synthesizing Queen of Sheba royal celestial heritage with ultra-modern cybernetic minimalism.
                        Every token and component is tested across light, dark, and high-contrast environments.
                    </p>
                </div>

                {/* Section 1: Color Tokens */}
                <section className="mb-16">
                    <h2 className="font-display text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-amber-500" /> Sheba Gold & Amber Palette (Wisdom & Royalty)
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        {goldTokens.map((t) => (
                            <div key={t.name} className="rounded-xl overflow-hidden shadow-xs border border-slate-200/50 dark:border-slate-800">
                                <div className={`h-20 flex items-end p-2.5 ${t.class}`}>
                                    <span className="text-xs font-mono">{t.hex}</span>
                                </div>
                                <div className="p-2.5 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                    {t.name}
                                </div>
                            </div>
                        ))}
                    </div>

                    <h2 className="font-display text-2xl font-bold mt-10 mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-cyan-400" /> Obsidian & Cyber Cyan Accents (Cyber Security & AI)
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                        {obsidianTokens.map((t) => (
                            <div key={t.name} className="rounded-xl overflow-hidden shadow-xs border border-slate-200/50 dark:border-slate-800">
                                <div className={`h-20 flex items-end p-2.5 ${t.class}`}>
                                    <span className="text-xs font-mono">{t.hex}</span>
                                </div>
                                <div className="p-2.5 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                    {t.name}
                                </div>
                            </div>
                        ))}
                        {cyanTokens.map((t) => (
                            <div key={t.name} className="rounded-xl overflow-hidden shadow-xs border border-slate-200/50 dark:border-slate-800">
                                <div className={`h-20 flex items-end p-2.5 ${t.class}`}>
                                    <span className="text-xs font-mono">{t.hex}</span>
                                </div>
                                <div className="p-2.5 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200">
                                    {t.name}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 2: Typography */}
                <section className="mb-16">
                    <h2 className="font-display text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                        Typography Hierarchy
                    </h2>
                    <div className="space-y-6 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
                        <div>
                            <span className="text-xs font-mono text-amber-500 uppercase">Display Font: Space Grotesk</span>
                            <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                                Intelligent software for growing businesses.
                            </p>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                            <span className="text-xs font-mono text-cyan-400 uppercase">Body Font: Plus Jakarta Sans / Inter</span>
                            <p className="font-body text-base text-slate-600 dark:text-slate-300 max-w-2xl mt-1 leading-relaxed">
                                We design, engineer, and deploy high-performance software, enterprise ERPs, and Agentic AI solutions tailored for African enterprises and visionary global teams.
                            </p>
                        </div>
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                            <span className="text-xs font-mono text-emerald-400 uppercase">Ethiopic Typography: Noto Sans Ethiopic</span>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                                ለሚያድጉ ንግዶች ብልህ ሶፍትዌር እና የዲጂታል ስርዓቶች።
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 3: Interactive UI Elements */}
                <section className="mb-16">
                    <h2 className="font-display text-2xl font-bold mb-6 text-slate-900 dark:text-white">
                        Component Primitives
                    </h2>

                    {/* Buttons */}
                    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 mb-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Button System</h3>
                        <div className="flex flex-wrap items-center gap-3">
                            <Button variant="gold" size="lg">
                                <Sparkles className="h-4 w-4" /> Gold Primary Large
                            </Button>
                            <Button variant="gold">
                                Gold Primary
                            </Button>
                            <Button variant="default">
                                Slate Default
                            </Button>
                            <Button variant="outline">
                                Outline Action
                            </Button>
                            <Button variant="secondary">
                                Secondary Button
                            </Button>
                            <Button variant="ghost">
                                Ghost
                            </Button>
                            <Button variant="danger">
                                Danger
                            </Button>
                        </div>
                    </div>

                    {/* Badges */}
                    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 mb-6">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Badges & Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="gold">Sheba Gold</Badge>
                            <Badge variant="cyan">Agentic AI</Badge>
                            <Badge variant="success">Active System</Badge>
                            <Badge variant="outline">Enterprise Grade</Badge>
                            <Badge variant="secondary">PHP 8.3 & React 19</Badge>
                            <Badge variant="default">cPanel Ready</Badge>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="gold-glow">
                            <CardHeader>
                                <div className="h-10 w-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-2">
                                    <Cpu className="h-5 w-5" />
                                </div>
                                <CardTitle>Agentic AI Systems</CardTitle>
                                <CardDescription>Autonomous decision agents</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
                                Multi-agent orchestrations executing multi-step business logic autonomously.
                            </CardContent>
                            <CardFooter>
                                <Button variant="link" className="p-0">
                                    Learn more <ArrowRight className="h-3.5 w-3.5 ml-1" />
                                </Button>
                            </CardFooter>
                        </Card>

                        <Card className="cyan-glow">
                            <CardHeader>
                                <div className="h-10 w-10 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mb-2">
                                    <Shield className="h-5 w-5" />
                                </div>
                                <CardTitle>Cyber Security</CardTitle>
                                <CardDescription>Zero-trust architecture</CardDescription>
                            </CardHeader>
                            <CardContent className="text-sm text-slate-600 dark:text-slate-300">
                                Penetration testing, strict CSP headers, Argon2id, and hardened defenses.
                            </CardContent>
                            <CardFooter>
                                <Button variant="link" className="p-0 text-cyan-500">
                                    Security audits <ArrowRight className="h-3.5 w-3.5 ml-1" />
                                </Button>
                            </CardFooter>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="h-10 w-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-2">
                                    <CheckCircle2 className="h-5 w-5" />
                                </div>
                                <CardTitle>Interactive Forms</CardTitle>
                                <CardDescription>Accessible inputs & validation</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Input placeholder="Enter your business email" />
                                <Textarea placeholder="Describe your project vision..." rows={2} />
                            </CardContent>
                            <CardFooter>
                                <Button variant="gold" size="sm" className="w-full">
                                    Submit Inquiry
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
