import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { NeuralOrbFallback } from './NeuralOrbFallback';

export function NeuralOrb({ className }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [useFallback, setUseFallback] = useState<boolean>(() => {
        if (typeof window === 'undefined') return true;
        // Fallback on mobile, tablets or reduced-motion
        return window.innerWidth < 1024 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });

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

        // Create Golden Neural Mesh Sphere
        const geometry = new THREE.IcosahedronGeometry(75, 2);
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            wireframe: true,
            transparent: true,
            opacity: 0.28,
        });
        const sphereMesh = new THREE.Mesh(geometry, wireframeMaterial);
        scene.add(sphereMesh);

        // Core Glowing Points
        const pointsMat = new THREE.PointsMaterial({
            color: 0x06b6d4,
            size: 3.5,
            transparent: true,
            opacity: 0.85,
        });
        const pointsMesh = new THREE.Points(geometry, pointsMat);
        scene.add(pointsMesh);

        // Outer Celestial Ring
        const ringGeo = new THREE.TorusGeometry(105, 0.6, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            transparent: true,
            opacity: 0.4,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 3;
        scene.add(ringMesh);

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
            if (renderer?.domElement && container.contains(renderer.domElement)) {
                container.removeChild(renderer.domElement);
            }
            geometry.dispose();
            wireframeMaterial.dispose();
            pointsMat.dispose();
            ringGeo.dispose();
            ringMat.dispose();
            renderer?.dispose();
        };
    }, [useFallback]);

    if (useFallback) {
        return <NeuralOrbFallback className={className} />;
    }

    return (
        <div
            ref={mountRef}
            className={className || 'w-full h-full min-h-[360px] flex items-center justify-center'}
            aria-hidden="true"
        />
    );
}
