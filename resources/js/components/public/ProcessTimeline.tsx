import React from 'react';
import { Search, PenTool, Code2, Rocket, LifeBuoy } from 'lucide-react';

export function ProcessTimeline() {
    const steps = [
        {
            number: '01',
            title: 'Discover & Model',
            description: 'We audit your manual workflows, interview key stakeholders, analyze data bottlenecks, and blueprint your exact architecture.',
            icon: Search,
            tag: 'Week 1',
        },
        {
            number: '02',
            title: 'Design & Prototype',
            description: 'Interactive wireframes, UX design tokens, database schemas, and API contracts reviewed and validated before code.',
            icon: PenTool,
            tag: 'Week 2-3',
        },
        {
            number: '03',
            title: 'Engineering & Tests',
            description: 'Iterative two-week sprints. High-availability code with automated tests, security middleware, and continuous deployment.',
            icon: Code2,
            tag: 'Week 3-7',
        },
        {
            number: '04',
            title: 'Audit & Launch',
            description: 'Zero-downtime cutover, end-to-end data migration, penetration testing, staff onboarding, and executive sign-off.',
            icon: Rocket,
            tag: 'Week 8',
        },
        {
            number: '05',
            title: 'Evolve & Support',
            description: 'Proactive 24/7 monitoring, security updates, SLA response times, and ongoing feature evolution.',
            icon: LifeBuoy,
            tag: 'Ongoing',
        },
    ];

    return (
        <div className="relative">
            {/* Desktop Center Connector Line */}
            <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-0.5 -translate-x-1/2 bg-gradient-to-b from-amber-500 via-cyan-400 to-amber-500 opacity-30" />

            <div className="space-y-8 lg:space-y-12">
                {steps.map((step, index) => {
                    const Icon = step.icon;
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={step.number}
                            className={`flex flex-col lg:flex-row items-center gap-6 ${
                                isEven ? 'lg:flex-row-reverse' : ''
                            }`}
                        >
                            {/* Content Card */}
                            <div className="w-full lg:w-1/2">
                                <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 shadow-lg backdrop-blur-md hover:border-amber-500/40 transition-all group">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-2xl font-black text-amber-500/40 group-hover:text-amber-500 transition-colors">
                                            {step.number}
                                        </span>
                                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-amber-500/10 text-amber-500 border border-amber-500/20">
                                            {step.tag}
                                        </span>
                                    </div>
                                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        {step.title}
                                    </h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {/* Node Center Icon */}
                            <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-bold shadow-lg shadow-amber-500/30">
                                <Icon className="h-5 w-5" />
                            </div>

                            {/* Spacer on desktop */}
                            <div className="hidden lg:block w-1/2" />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
