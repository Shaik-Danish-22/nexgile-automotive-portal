
"use client";

import { BackgroundPaths } from '@/components/ui/background-paths';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-[#0A0A0F]">
      <BackgroundPaths 
        title="NEXGILE" 
        subtitle="The next generation of automotive retail operations. Intelligent, immersive, and data-driven."
        ctaText="Enter Platform"
        onCtaClick={() => router.push('/dashboard')}
      />

      <footer className="absolute bottom-0 w-full py-12 px-6 border-t border-white/5 text-center bg-gradient-to-t from-black to-transparent">
        <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em]">
          &copy; 2024 NexGile Systems. Immersive Dealer Intelligence.
        </p>
      </footer>
    </main>
  );
}
