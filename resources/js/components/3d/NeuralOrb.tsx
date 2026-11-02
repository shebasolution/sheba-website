import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { NeuralOrbFallback } from './NeuralOrbFallback';
import { useTheme } from '@/hooks/useTheme';

function cleanHexColor(colorStr?: string, defaultHex = '#107f77'): string {
    if (!colorStr) return defaultHex;
    const trimmed = colorStr.trim();
    if (trimmed.startsWith('#')) return trimmed;
    if (/^[0-9A-Fa-f]{6}$/.test(trimmed)) return `#${trimmed}`;
    return defaultHex;
}

export function NeuralOrb({ className, color }: { className?: string; color?: string }) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const { brandColor } = useTheme();
    const activeColor = cleanHexColor(color || brandColor, '#107f77');

    const [useFallback, setUseFallback] = useState<boolean>(() => {
        if (typeof window === 'undefined') return true;
        // Fallback on mobile, tablets or reduced-motion
        return window.innerWidth < 1024 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

    const materialsRef = useRef<{
        wireframe?: THREE.MeshBasicMaterial;
        points?: THREE.PointsMaterial;
        ring?: THREE.MeshBasicMaterial;
    }>({});

    // Live color update function without recreating WebGL context
    const applyColor = (hex: string) => {
        try {
            const baseHex = cleanHexColor(hex, '#107f77');
            const baseColor = new THREE.Color(baseHex);
            // Luminous glowing core points: blend brand color towards white for high vibrancy
            const pointsColor = baseColor.clone().lerp(new THREE.Color('#ffffff'), 0.45);

            if (materialsRef.current.wireframe) {
                materialsRef.current.wireframe.color.copy(baseColor);
                materialsRef.current.wireframe.needsUpdate = true;
            }
            if (materialsRef.current.ring) {
                materialsRef.current.ring.color.copy(baseColor);
                materialsRef.current.ring.needsUpdate = true;
            }
            if (materialsRef.current.points) {
                materialsRef.current.points.color.copy(pointsColor);
                materialsRef.current.points.needsUpdate = true;
            }
        } catch (e) {
            console.warn('Failed to update NeuralOrb color:', e);
        }
    };

    // Update whenever activeColor changes
    useEffect(() => {
        applyColor(activeColor);
    }, [activeColor]);

    useEffect(() => {
        if (useFallback || !mountRef.current) return;

        const container = mountRef.current;
        const width = container.clientWidth;
        const height = container.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        camera.position.z = 240;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
            container.appendChild(renderer.domElement);
        } catch (e) {
            setUseFallback(true);
            return;
        }

        const baseColor = new THREE.Color(activeColor);
        const pointsColor = baseColor.clone().lerp(new THREE.Color('#ffffff'), 0.45);

        // 1. Neural Mesh Sphere
        const geometry = new THREE.IcosahedronGeometry(75, 2);
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: baseColor,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
        });
        const sphereMesh = new THREE.Mesh(geometry, wireframeMaterial);
        scene.add(sphereMesh);

        // 2. Core Glowing Points
        const pointsMat = new THREE.PointsMaterial({
            color: pointsColor,
            size: 3.5,
            transparent: true,
            opacity: 0.9,
        });
        const pointsMesh = new THREE.Points(geometry, pointsMat);
        scene.add(pointsMesh);

        // 3. Outer Celestial Ring
        const ringGeo = new THREE.TorusGeometry(105, 0.6, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({
            color: baseColor,
            transparent: true,
            opacity: 0.45,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 3;
        scene.add(ringMesh);

        materialsRef.current = {
            wireframe: wireframeMaterial,
            points: pointsMat,
            ring: ringMat,
        };

        // Custom event listener for instant color updates
        const handleCustomBrandEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ color: string }>;
            if (customEvent.detail?.color) {
                applyColor(customEvent.detail.color);
            }
        };
        window.addEventListener('sheba:brand-change', handleCustomBrandEvent);

        let animationFrameId: number;

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);

            sphereMesh.rotation.y += 0.003;
            sphereMesh.rotation.x += 0.0015;
            pointsMesh.rotation.y += 0.003;
            pointsMesh.rotation.x += 0.0015;
            ringMesh.rotation.z += 0.002;

            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            if (!container || !renderer) return;
            const newW = container.clientWidth;
            const newH = container.clientHeight;
            camera.aspect = newW / newH;
            camera.updateProjectionMatrix();
            renderer.setSize(newW, newH);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('sheba:brand-change', handleCustomBrandEvent);
            if (renderer?.domElement && container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            geometry.dispose();
            wireframeMaterial.dispose();
            pointsMat.dispose();
            ringGeo.dispose();
            ringMat.dispose();
            renderer?.dispose();
            materialsRef.current = {};
        };
    }, [useFallback]);

    if (useFallback) {
        return <NeuralOrbFallback className={className} color={activeColor} />;
    }

    return (
        <div
            ref={mountRef}
            className={className || 'w-full h-full min-h-[360px] flex items-center justify-center'}
            aria-hidden="true"
        />
    );
}
