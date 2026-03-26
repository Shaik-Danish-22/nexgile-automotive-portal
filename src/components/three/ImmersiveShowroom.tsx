
"use client";

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stage, PresentationControls, Float, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function FuturisticCarModel() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t / 4) * 0.2;
    meshRef.current.position.y = Math.sin(t / 2) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[4, 0.8, 1.8]} />
        <MeshDistortMaterial color="#6366F1" speed={2} distort={0.2} radius={1} />
      </mesh>
      {/* Cabin */}
      <mesh position={[-0.2, 1.1, 0]}>
        <boxGeometry args={[2, 0.6, 1.4]} />
        <meshStandardMaterial color="#22D3EE" transparent opacity={0.6} />
      </mesh>
      {/* Wheels */}
      {[[-1.2, 0.2, 0.8], [1.2, 0.2, 0.8], [-1.2, 0.2, -0.8], [1.2, 0.2, -0.8]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}
      {/* Neon Glow under */}
      <pointLight position={[0, -0.5, 0]} color="#C026D3" intensity={2} distance={5} />
    </group>
  );
}

export function ImmersiveShowroom() {
  return (
    <div className="w-full h-[80vh] relative glass-card overflow-hidden mt-10">
      <div className="absolute top-10 left-10 z-10 max-w-md">
        <h3 className="text-4xl font-headline font-bold text-white mb-4">NexGile Core v3.0</h3>
        <p className="text-muted-foreground leading-relaxed">
          Interactive digital twin synthesis. Experience the future of inventory visualization with real-time physics and lighting.
        </p>
      </div>
      
      <div className="absolute bottom-10 right-10 z-10 text-right">
        <div className="p-4 glass rounded-2xl border-white/10">
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent mb-1">Rendering Performance</p>
          <p className="text-2xl font-headline font-bold text-white">120 FPS</p>
        </div>
      </div>

      <Canvas dpr={[1, 2]} shadows>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <Stage environment="city" intensity={0.5} contactShadow={false}>
              <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <FuturisticCarModel />
              </Float>
            </Stage>
          </PresentationControls>
        </Suspense>
      </Canvas>
      
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0A0A0F]" />
    </div>
  );
}
