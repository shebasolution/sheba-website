import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '@/layouts/PublicLayout';
import { PageProps, TeamMember } from '@/types';
import { toUrl } from '@/lib/url';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Bot, ExternalLink, Globe, Users } from 'lucide-react';

interface TeamProps {
    team: TeamMember[];
    heroBlock?: Record<string, any>;
    meta?: {
        title?: string;
        description?: string;
    };
}

function TeamMemberPhoto({ member }: { member: TeamMember }) {
    const [imgError, setImgError] = useState(false);
    const resolvedPhoto = member.photo_url ? toUrl(member.photo_url) : '';

    if (resolvedPhoto && !imgError) {
        return (
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800/80">
                <img
                    src={resolvedPhoto}
                    alt={`${member.name} - ${member.role}`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
            </div>
        );
    }

    const initials = (member.name || '?')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    return (
        <div className="relative aspect-[4/3] w-full overflow-hidden sheba-card-gradient border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center font-display text-3xl font-extrabold text-brand-700 dark:text-brand-300 shadow-sm">
                {initials}
            </div>
        </div>
    );
}

export default function Team({ team = [], heroBlock, meta }: TeamProps) {
    const { company } = usePage<PageProps>().props;
    const companyName = company?.name || 'Sheba Solutions';
    const aiEnabled = company?.ai_enabled !== false;

    return (
        <PublicLayout>
            <Head>
                <title>{meta?.title || `Our Team | ${companyName}`}</title>
                <meta
                    name="description"
                    content={
                        meta?.description ||
                        `Meet the leadership, engineers, and product specialists at ${companyName}.`
                    }
                />
            </Head>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-16 md:py-24 border-b border-slate-200/80 dark:border-slate-800/80 hero-mesh">
                <div
                    className="absolute inset-0 sheba-tech-grid opacity-45 dark:opacity-25 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
                    aria-hidden="true"
                />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
                    <Badge variant="brand" className="text-xs">
                        {heroBlock?.badge || `Team ${companyName}`}
                    </Badge>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        {heroBlock?.title || `Meet the People Behind ${companyName}`}
                    </h1>
                    <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                        {heroBlock?.subtitle ||
                            'Software architects, product engineers, AI specialists, and delivery leads committed to building dependable technology for growing organizations.'}
                    </p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {team.length === 0 ? (
                        <Card className="p-12 text-center border-dashed max-w-xl mx-auto">
                            <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                                <Users className="w-7 h-7" />
                            </div>
                            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                Team Profiles Coming Soon
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                                Our team directory is currently being updated. Reach out to connect with our engineers and consultants.
                            </p>
                            <div className="mt-6">
                                <Link href="/contact">
                                    <Button variant="brand">Contact Our Team</Button>
                                </Link>
                            </div>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                            {team.map((member) => (
                                <Card
                                    key={member.id}
                                    className="group overflow-hidden flex flex-col bg-white dark:bg-slate-900/75 border-slate-200/90 dark:border-slate-800/90 sheba-card-interactive"
                                >
                                    <TeamMemberPhoto member={member} />

                                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                                        <div className="space-y-2.5">
                                            <div>
                                                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                                                    {member.name}
                                                </h2>
                                                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 mt-1">
                                                    {member.role}
                                                </p>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                                {member.bio}
                                            </p>
                                        </div>

                                        {(member.linkedin_url || member.twitter_url) && (
                                            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2.5">
                                                {member.linkedin_url && (
                                                    <a
                                                        href={member.linkedin_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`${member.name} LinkedIn`}
                                                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500/40 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                                    >
                                                        <Globe className="w-3.5 h-3.5" />
                                                        <span>LinkedIn</span>
                                                    </a>
                                                )}
                                                {member.twitter_url && (
                                                    <a
                                                        href={member.twitter_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`${member.name} Profile`}
                                                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-brand-500/40 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                                    >
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                        <span>X / Social</span>
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-16 sheba-card-gradient border-t border-brand-500/20 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        Work Directly With Our Engineering Team
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                        Whether you are launching a new digital platform, deploying ERP workflows, or integrating practical AI, our team is ready to help.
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
