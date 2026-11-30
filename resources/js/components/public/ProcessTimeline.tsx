import React from 'react';
import { Search, PenTool, Code2, ShieldCheck, TrendingUp } from 'lucide-react';

export function ProcessTimeline() {
    const steps = [
        {
            number: '01',
            title: 'Discover',
            description: 'We learn your organization’s goals, operational workflows, constraints, and technical landscape before proposing a solution.',
            icon: Search,
        },
        {
            number: '02',
            title: 'Plan and Design',
            description: 'We structure the system architecture, user experience, database design, and delivery milestones for clear alignment.',
            icon: PenTool,
        },
        {
            number: '03',
            title: 'Develop',
            description: 'Our engineers build clean, maintainable software in focused iterations with regular progress reviews.',
            icon: Code2,
        },
        {
            number: '04',
            title: 'Test and Deploy',
            description: 'Every module undergoes thorough quality assurance, security checks, data migration, and guided staff onboarding.',
            icon: ShieldCheck,
        },
        {
            number: '05',
            title: 'Support and Improve',
            description: 'After launch, we provide dependable maintenance, updates, and ongoing improvements as your business grows.',
            icon: TrendingUp,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step) => {
                const Icon = step.icon;

                return (
                    <div
                        key={step.number}
                        className="relative p-6 rounded-2xl border border-slate-200/85 dark:border-slate-800/90 bg-white dark:bg-slate-900/75 sheba-card-interactive flex flex-col justify-between group"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="h-10 w-10 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-[var(--brand-foreground,#ffffff)] transition-colors">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <span className="font-mono text-sm font-bold text-slate-400 dark:text-slate-500 group-hover:text-brand-500 transition-colors">
                                    {step.number}
                                </span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                {step.title}
                            </h3>

                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
