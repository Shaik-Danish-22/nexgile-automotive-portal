
"use client";

import React from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { AnalyticsSection } from '@/components/dashboard/AnalyticsSection';
import { KPISection } from '@/components/dashboard/KPISection';
import { Button } from '@/components/ui/button';
import { Download, Filter, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  const { toast } = useToast();

  const handleRefresh = () => {
    toast({
      title: "Data Synced",
      description: "Latest retail metrics successfully updated from global store.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Retail Intelligence</h1>
            <p className="text-muted-foreground">Deep analysis of sales throughput and inventory velocity.</p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="glass border-white/10 rounded-xl" onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync Data
            </Button>
            <Button className="bg-primary rounded-xl shadow-lg neon-glow">
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        <KPISection />

        <AnalyticsSection />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8">
            <h3 className="text-xl font-headline font-bold mb-6">Market Share Analysis</h3>
            <div className="space-y-6">
              {[
                { label: 'Electric Vehicles', value: 42, color: 'bg-primary' },
                { label: 'Internal Combustion', value: 28, color: 'bg-accent' },
                { label: 'Hybrid Technology', value: 30, color: 'bg-purple-500' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{item.label}</span>
                    <span className="text-muted-foreground">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div className={cn("h-full transition-all duration-1000", item.color)} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <h3 className="text-xl font-headline font-bold mb-6">Inventory Velocity</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Avg Days in Stock', value: '14.2', sub: '-2.1 Days', subColor: 'text-green-400' },
                { label: 'Turnover Ratio', value: '5.8x', sub: '+0.4x', subColor: 'text-primary' },
                { label: 'Stock Accuracy', value: '99.8%', sub: 'Certified', subColor: 'text-muted-foreground' },
                { label: 'Reserve Rate', value: '18%', sub: '+5%', subColor: 'text-accent' },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={cn("text-[10px] font-bold", stat.subColor)}>{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
