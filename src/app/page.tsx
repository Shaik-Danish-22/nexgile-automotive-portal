
"use client";

import Link from 'next/link';
import { SignalConvergence } from '@/components/three/SignalConvergence';
import { ScrollHoverText } from '@/components/ui/scroll-hover-text';
import { ExpandingGallery } from '@/components/inventory/ExpandingGallery';
import { ImmersiveShowroom } from '@/components/three/ImmersiveShowroom';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, CarFront, Sparkles, Play } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0A0A0F]">
      <SignalConvergence />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="z-10 max-w-6xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-10 animate-in fade-in slide-in-from-top-4 duration-1000">
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent">Intelligent Dealer Management</span>
          </div>
          
          <ScrollHoverText 
            text="THE FUTURE OF AUTOMOTIVE RETAIL OPERATIONS" 
            className="font-headline text-5xl md:text-8xl font-black mb-10 tracking-tight leading-[0.9] text-white justify-center"
          />
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-in fade-in duration-1000 delay-500">
            Transform your dealership with NexGile's AI-driven system. Immersive inventory, predictive analytics, and premium sales workflows converged into one living platform.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
            <Link href="/dashboard">
              <Button size="lg" className="h-16 px-10 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(99,102,241,0.5)] text-lg font-bold group">
                Enter Platform
                <LayoutDashboard className="ml-3 w-5 h-5 transition-transform group-hover:scale-110" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-16 px-10 rounded-full glass border-white/10 hover:bg-white/10 text-lg font-bold gap-3 group">
              <Play className="w-4 h-4 fill-white" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Immersive 3D Experience */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-gradient mb-4">Digital Twin Simulation</h2>
          <p className="text-muted-foreground text-lg">Experience every vehicle in hyper-realistic 3D showroom environments.</p>
        </div>
        <ImmersiveShowroom />
      </section>

      {/* Experience Gallery */}
      <section className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-headline font-bold mb-6 text-gradient">The Living Showroom</h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A dynamic digital ecosystem that connects inventory, customers, and operations in real-time.
          </p>
        </div>
        <ExpandingGallery />
      </section>

      {/* CTA */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3" />
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h3 className="text-3xl md:text-5xl font-headline font-bold mb-8">Ready to evolve your retail strategy?</h3>
          <Link href="/inventory">
            <Button size="lg" variant="link" className="text-accent text-xl font-bold group">
              Explore the Inventory Engine
              <CarFront className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-2" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em]">
          &copy; 2024 NexGile Systems. Immersive Dealer Intelligence.
        </p>
      </footer>
    </main>
  );
}
