
"use client";

import Link from 'next/link';
import { BackgroundPaths } from '@/components/ui/background-paths';
import { ExpandingGallery } from '@/components/inventory/ExpandingGallery';
import { ImmersiveShowroom } from '@/components/three/ImmersiveShowroom';
import { Button } from '@/components/ui/button';
import { CarFront, LayoutDashboard } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-[#0A0A0F]">
      
      <BackgroundPaths 
        title="NexGile AutoPilot" 
        subtitle="The next generation of automotive retail operations. Intelligent, immersive, and data-driven."
        ctaText="Enter Platform"
        onCtaClick={() => router.push('/dashboard')}
      />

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
