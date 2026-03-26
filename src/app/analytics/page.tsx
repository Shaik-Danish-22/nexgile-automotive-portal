
"use client";

import React from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { AnalyticsSection } from '@/components/dashboard/AnalyticsSection';
import { KPISection } from '@/components/dashboard/KPISection';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, BarChart3, TrendingUp, PieChart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  const { toast } = useToast();

  const handleRefresh = () => {
    toast({
      title: "Syncing Data",
      description: "Fetching real-time retail intelligence...",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Strategic Intelligence</h1>
            <p className="text-muted-foreground">Deep analysis of performance cycles and inventory throughput.</p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="glass border-white/10 rounded-xl" onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Live
            </Button>
            <Button className="bg-primary rounded-xl shadow-lg neon-glow">
              <Download className="w-4 h-4 mr-2" />
              Intelligence Report
            </Button>
          </div>
        </div>

        <KPISection />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <AnalyticsSection />
          </div>
          
          <div className="space-y-6">
            <div className="glass-card p-6 h-full">
              <h3 className="text-lg font-headline font-bold mb-6 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-accent" />
                Market Mix
              </h3>
              <div className="space-y-6">
                {[
                  { label: 'EV/Hybrid', value: 42, color: 'bg-primary' },
                  { label: 'SUV Performance', value: 35, color: 'bg-accent' },
                  { label: 'Sedan Luxury', value: 23, color: 'bg-purple-500' },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{item.label}</span>
                      <span className="text-muted-foreground">{item.value}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full transition-all duration-1000", item.color)} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-3 h-3 text-primary" />
                  <span className="text-[10px] uppercase font-black tracking-widest text-primary">Trend Alert</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">EV demand is outpacing inventory by 12% in the current regional cluster.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-headline font-bold">Inventory Velocity</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Avg Days in Stock', value: '14.2', sub: '-2.1 Days', subColor: 'text-green-400' },
                { label: 'Turnover Ratio', value: '5.8x', sub: '+0.4x', subColor: 'text-primary' },
                { label: 'Reserve Rate', value: '18%', sub: '+5%', subColor: 'text-accent' },
                { label: 'Lead conversion', value: '24%', sub: 'Certified', subColor: 'text-muted-foreground' },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={cn("text-[10px] font-bold", stat.subColor)}>{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 group">
            <h3 className="text-xl font-headline font-bold mb-6">Regional Distribution</h3>
            <div className="flex items-center justify-center h-48 rounded-2xl bg-white/5 border border-dashed border-white/10">
              <p className="text-sm text-muted-foreground font-mono">MAP INTERFACE LOADING...</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
