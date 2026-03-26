"use client";

import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  friction: number;
  ease: number;
}

export function ParticleTextEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const words = ["NEXGILE", "AUTOMOTIVE AI", "SMART DEALERSHIP"];
  const currentWordIndex = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.ref;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = 600;
    canvas.height = 200;

    let particles: Particle[] = [];
    const gap = 3;

    function createParticles(text: string) {
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      ctx!.font = '900 70px "Space Grotesk"';
      ctx!.fillStyle = 'white';
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';
      ctx!.fillText(text, canvas.width / 2, canvas.height / 2);

      const pixels = ctx!.getImageData(0, 0, canvas.width, canvas.height).data;
      const newParticles: Particle[] = [];

      for (let y = 0; y < canvas.height; y += gap) {
        for (let x = 0; x < canvas.width; x += gap) {
          const index = (y * canvas.width + x) * 4;
          const alpha = pixels[index + 3];
          if (alpha > 128) {
            newParticles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              originX: x,
              originY: y,
              color: 'white',
              size: 1.5,
              vx: 0,
              vy: 0,
              friction: 0.95,
              ease: 0.1,
            });
          }
        }
      }
      return newParticles;
    }

    particles = createParticles(words[currentWordIndex.current]);

    function update() {
      ctx!.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        const dx = p.originX - p.x;
        const dy = p.originY - p.y;
        p.vx += dx * p.ease;
        p.vy += dy * p.ease;
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.x += p.vx;
        p.y += p.vy;

        ctx!.fillStyle = p.color;
        ctx!.fillRect(p.x, p.y, p.size, p.size);
      });

      requestAnimationFrame(update);
    }

    const interval = setInterval(() => {
      currentWordIndex.current = (currentWordIndex.current + 1) % words.length;
      const targetParticles = createParticles(words[currentWordIndex.current]);
      
      if (targetParticles.length > particles.length) {
        const diff = targetParticles.length - particles.length;
        for (let i = 0; i < diff; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            originX: canvas.width / 2,
            originY: canvas.height / 2,
            color: 'white',
            size: 1.5,
            vx: 0,
            vy: 0,
            friction: 0.95,
            ease: 0.1,
          });
        }
      } else if (targetParticles.length < particles.length) {
        particles = particles.slice(0, targetParticles.length);
      }

      targetParticles.forEach((tp, i) => {
        if (particles[i]) {
          particles[i].originX = tp.originX;
          particles[i].originY = tp.originY;
        }
      });
    }, 3000);

    const animId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[200px] flex items-center justify-center pointer-events-none">
      <div className="absolute blur-[80px] bg-indigo-500/20 w-[400px] h-[150px] rounded-full" />
      <canvas 
        ref={canvasRef} 
        className="mix-blend-screen opacity-90 max-w-full h-auto"
      />
    </div>
  );
}
