import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';

function cleanHexColor(colorStr?: string, defaultHex = '#107f77'): string {
    if (!colorStr) return defaultHex;
    const trimmed = colorStr.trim();
    if (trimmed.startsWith('#')) return trimmed;
    if (/^[0-9A-Fa-f]{6}$/.test(trimmed)) return `#${trimmed}`;
    return defaultHex;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean, 16);
    if (isNaN(bigint)) return { r: 16, g: 127, b: 119 };
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    };
}

export function NeuralOrbFallback({ className, color }: { className?: string; color?: string }) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const { brandColor } = useTheme();
    const activeColor = cleanHexColor(color || brandColor, '#107f77');
    const colorRef = useRef<string>(activeColor);

    useEffect(() => {
        colorRef.current = activeColor;
    }, [activeColor]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        };
        window.addEventListener('resize', handleResize);

        const handleCustomBrandEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ color: string }>;
            if (customEvent.detail?.color) {
                colorRef.current = cleanHexColor(customEvent.detail.color, '#107f77');
            }
        };
        window.addEventListener('sheba:brand-change', handleCustomBrandEvent);

        // Particle nodes
        const particleCount = 35;
        const particles: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
        }> = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                radius: Math.random() * 2.5 + 1.5,
            });
        }

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            const { r, g, b } = hexToRgb(colorRef.current);

            // Draw connecting neural lines
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${1 - (dist / 110) * 0.85})`;
                        ctx.lineWidth = 0.75;
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.8)`;
                ctx.shadowBlur = 8;
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        const animate = () => {
            render();
        };

        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('sheba:brand-change', handleCustomBrandEvent);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className={className || 'w-full h-full block pointer-events-none opacity-80'}
            aria-hidden="true"
        />
    );
}
