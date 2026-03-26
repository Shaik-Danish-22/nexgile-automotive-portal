import Link from 'next/link';
import { DataFlowVisual } from '@/components/three/DataFlowVisual';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <DataFlowVisual />
      
      <div className="z-10 text-center max-w-5xl px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 animate-float">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-xs font-medium text-accent">Next-Gen Dealer Management</span>
        </div>
        
        <h1 className="font-headline text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-[1.1] text-gradient">
          The Future of Automotive <br className="hidden md:block" /> Retail Operations
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-body">
          Transform your dealership with AI-driven insights, immersive inventory management, and high-performance sales workflows.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard">
            <Button size="lg" className="h-14 px-8 rounded-full bg-primary hover:bg-primary/90 shadow-xl neon-glow text-base font-semibold group">
              View Dashboard
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/inventory">
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-white/10 hover:bg-white/5 text-base font-semibold backdrop-blur-md">
              Explore Inventory
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
        <span className="text-[10px] uppercase font-bold tracking-widest">Scroll to explore</span>
        <ChevronDown className="w-4 h-4" />
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-accent/20 rounded-full blur-[120px]" />
      </div>
    </main>
  );
}
