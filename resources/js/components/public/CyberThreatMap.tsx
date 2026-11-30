import React, { useEffect, useState } from 'react';
import { ShieldCheck, AlertTriangle, Radio } from 'lucide-react';

interface ThreatEvent {
    id: number;
    source: string;
    target: string;
    type: string;
    status: 'Blocked' | 'Mitigated' | 'Filtered';
    time: string;
}

export function CyberThreatMap() {
    const [events, setEvents] = useState<ThreatEvent[]>([
        { id: 1, source: '185.220.101.45 (Tor Exit)', target: 'API Gateway /auth', type: 'Credential Stuffing', status: 'Blocked', time: 'Just now' },
        { id: 2, source: '45.154.255.89 (Botnet)', target: 'Public GraphQL Endpoint', type: 'SQLi Probe', status: 'Mitigated', time: '12s ago' },
        { id: 3, source: '103.203.57.12 (Crawler)', target: 'Admin URL Sweep', type: 'Dir Trav / Path Injection', status: 'Blocked', time: '28s ago' },
        { id: 4, source: '194.26.29.112 (Scanner)', target: 'WAF Edge Proxy', type: 'DDoS SYN Flood Spike', status: 'Filtered', time: '45s ago' },
    ]);

    useEffect(() => {
        const attackTypes = ['XSS Vector', 'Prompt Injection', 'JWT Forgery', 'CORS Origin Hijack', 'Brute Force Probe'];
        const targets = ['ERP API Core', 'Customer Vault', 'OAuth Token Provider', 'Dispensary Sync Socket'];

        const interval = setInterval(() => {
            const newEvent: ThreatEvent = {
                id: Date.now(),
                source: `${Math.floor(Math.random() * 200 + 20)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
                target: targets[Math.floor(Math.random() * targets.length)],
                type: attackTypes[Math.floor(Math.random() * attackTypes.length)],
                status: 'Blocked',
                time: 'Just now',
            };

            setEvents((prev) => [newEvent, ...prev.slice(0, 4)]);
        }, 3500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="rounded-2xl border border-cyan-500/20 bg-slate-950/90 p-5 shadow-2xl backdrop-blur-xl text-slate-100 font-mono text-xs overflow-hidden">
            {/* Radar Header */}
            <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-cyan-400 animate-pulse" />
                    <span className="font-bold tracking-wider text-cyan-400 uppercase text-[11px]">
                        Zero-Trust Edge Perimeter
                    </span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>DEFENSES ACTIVE (100% BLOCKED)</span>
                </div>
            </div>

            {/* Decorative Vector Radar Canvas */}
            <div className="relative h-44 my-3 flex items-center justify-center overflow-hidden rounded-xl bg-slate-900/50 border border-slate-800">
                {/* Radar Grid Circles */}
                <div className="absolute h-36 w-36 rounded-full border border-cyan-500/20 animate-ping opacity-25" />
                <div className="absolute h-28 w-28 rounded-full border border-cyan-500/30" />
                <div className="absolute h-16 w-16 rounded-full border border-cyan-500/40" />
                <div className="absolute h-4 w-4 rounded-full bg-cyan-400 shadow-md shadow-cyan-400" />

                {/* Sweep Hand */}
                <div className="absolute h-28 w-28 rounded-full border-t-2 border-r-2 border-cyan-400/80 animate-spin" />

                {/* Simulated geographic nodes */}
                <div className="absolute top-8 left-12 h-2 w-2 rounded-full bg-red-400 animate-ping" />
                <div className="absolute bottom-10 right-16 h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                <div className="absolute top-14 right-24 h-2 w-2 rounded-full bg-red-400" />

                <span className="absolute bottom-2 left-3 text-[10px] text-slate-400 font-mono">
                    LATENCY: 14ms | CIPHER: TLS 1.3 / ChaCha20-Poly1305
                </span>
            </div>

            {/* Live Event Stream */}
            <div className="space-y-1.5 pt-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                    Real-Time Interception Log:
                </span>
                {events.map((ev) => (
                    <div
                        key={ev.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px]"
                    >
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                            <span className="text-slate-300">{ev.source}</span>
                            <span className="text-slate-400">→</span>
                            <span className="text-slate-200 font-medium">{ev.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                                {ev.status}
                            </span>
                            <span className="text-[10px] text-slate-400">{ev.time}</span>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-[10px] text-slate-400 text-center mt-3 italic">
                *Simulated perimeter threat telemetry demonstrating continuous edge mitigation.
            </p>
        </div>
    );
}
