
"use client";

import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stage, PresentationControls, Float, MeshDistortMaterial, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

function FuturisticCarModel() {
  const meshRef = useRef<THREE.Group>(null);
  const [scrollRotation, setScrollRotation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setScrollRotation(scrollPos * 0.005);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    // Combine auto-float with scroll-based rotation
    meshRef.current.rotation.y = scrollRotation + Math.sin(t / 4) * 0.1;
    meshRef.current.position.y = Math.sin(t / 2) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Chassis */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[4.2, 0.4, 2]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Body Core */}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[4, 0.6, 1.9]} />
        <MeshDistortMaterial color="#6366F1" speed={2} distort={0.1} radius={1} metalness={0.8} />
      </mesh>

      {/* Glass Canopy */}
      <mesh position={[-0.2, 1.2, 0]}>
        <boxGeometry args={[2.2, 0.5, 1.5]} />
        <meshStandardMaterial color="#22D3EE" transparent opacity={0.4} metalness={1} roughness={0} />
      </mesh>

      {/* Neon Lighting Strips */}
      <mesh position={[2, 0.7, 0]}>
        <boxGeometry args={[0.1, 0.2, 1.8]} />
        <meshStandardMaterial color="#C026D3" emissive="#C026D3" emissiveIntensity={5} />
      </mesh>

      {/* Wheels with rotation simulation */}
      {[[-1.4, 0.3, 0.95], [1.4, 0.3, 0.95], [-1.4, 0.3, -0.95], [1.4, 0.3, -0.95]].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.35, 32]} />
            <meshStandardMaterial color="#050505" metalness={0.5} roughness={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.18]}>
            <circleGeometry args={[0.3, 32]} />
            <meshStandardMaterial color="#6366F1" emissive="#6366F1" emissiveIntensity={1} />
          </mesh>
        </group>
      ))}
      
      <pointLight position={[0, -0.5, 0]} color="#C026D3" intensity={3} distance={6} />
    </group>
  );
}

export function ImmersiveShowroom() {
  return (
    <div className="w-full h-[90vh] relative glass-card overflow-hidden mt-10 group">
      <div className="absolute top-12 left-12 z-20 max-w-lg pointer-events-none">
        <h3 className="text-5xl font-headline font-bold text-white mb-6 leading-tight">
          NexGile <span className="text-gradient">Synthesis</span>
        </h3>
        <p className="text-muted-foreground text-lg leading-relaxed backdrop-blur-sm bg-black/10 p-4 rounded-2xl border border-white/5">
          A living digital twin of your inventory. Scroll to rotate and examine the aerodynamic engineering and integrated AI sensor arrays.
        </p>
      </div>
      
      <div className="absolute bottom-12 right-12 z-20 text-right pointer-events-none">
        <div className="p-6 glass rounded-3xl border-white/10 neon-glow-accent">
          <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-accent mb-2">Neural Engine Stats</p>
          <p className="text-3xl font-headline font-bold text-white">4.2 TFLOPS</p>
          <div className="w-32 h-1 bg-white/5 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-accent w-3/4 animate-pulse" />
          </div>
        </div>
      </div>

      <Canvas dpr={[1, 2]} shadows gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={40} />
          <Environment preset="city" />
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 4, Math.PI / 4]}
            azimuth={[-Math.PI / 2, Math.PI / 2]}
          >
            <Stage environment="city" intensity={0.6} contactShadow={false}>
              <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <FuturisticCarModel />
              </Float>
            </Stage>
          </PresentationControls>
          <gridHelper args={[20, 20, 0x6366F1, 0x22D3EE]} position={[0, -1, 0]} opacity={0.1} transparent />
        </Suspense>
      </Canvas>
      
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0A0A0F]/50 via-transparent to-[#0A0A0F]" />
    </div>
  );
}
