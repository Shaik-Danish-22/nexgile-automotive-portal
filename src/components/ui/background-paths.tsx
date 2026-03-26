"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ParticleTextEffect } from "./particle-text";

function FloatingPaths({ position }: { position: number }) {
    const paths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        color: `rgba(99, 102, 241, ${0.05 + i * 0.01})`,
        width: 0.5 + i * 0.03,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg
                className="w-full h-full text-primary dark:text-primary"
                viewBox="0 0 696 316"
                fill="none"
            >
                <title>Background Paths</title>
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={0.1 + path.id * 0.03}
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.3, 0.6, 0.3],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 20 + Math.random() * 10,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

export function BackgroundPaths({
    subtitle = "The Future of Automotive Retail Operations. Intelligent, immersive, and data-driven.",
    ctaText = "Enter Platform",
    onCtaClick,
}: {
    subtitle?: string;
    ctaText?: string;
    onCtaClick?: () => void;
}) {
    return (
        <div className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-transparent">
            <div className="absolute inset-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="mb-4">
                      <ParticleTextEffect />
                    </div>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto backdrop-blur-sm px-4"
                    >
                        {subtitle}
                    </motion.p>

                    <div
                        className="inline-block group relative bg-gradient-to-b from-primary/20 to-accent/20 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-2xl hover:shadow-primary/20 transition-all duration-300"
                    >
                        <Button
                            variant="ghost"
                            onClick={onCtaClick}
                            className="rounded-[1.15rem] px-12 py-8 text-xl font-bold backdrop-blur-md bg-primary hover:bg-primary/90 text-white transition-all duration-300 group-hover:-translate-y-0.5 border border-white/10"
                        >
                            <span className="opacity-90 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                                {ctaText}
                            </span>
                            <span
                                className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300"
                            >
                                →
                            </span>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
