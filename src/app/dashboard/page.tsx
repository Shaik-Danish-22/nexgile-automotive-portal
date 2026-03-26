"use client";

import React, { useState } from 'react';
import { KPISection } from '@/components/dashboard/KPISection';
import { AnalyticsSection } from '@/components/dashboard/AnalyticsSection';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Sparkles, BrainCircuit, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getSalesPredictionInsights } from '@/ai/flows/sales-prediction-insights';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function DashboardPage() {
  const { toast } = useToast();
  const [loadingAI, setLoadingAI] = useState(false);

  const handlePredict = async () => {
    setLoadingAI(true);
    try {
      const result = await getSalesPredictionInsights({
        historicalSalesData: "Previous month: 342 units, revenue $124k.",
        marketTrends: "EV demand rising 15%, fuel prices stable.",
        predictionPeriod: "Next Quarter"
      });
      toast({
        title: "AI Analysis Complete",
        description: result.salesPredictionSummary,
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "AI engine is busy. Please try again later.",
      });
    } finally {
      setLoadingAI(false);
    }
  };

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Deal Initialized",
      description: "Redirecting to active deal desk workspace...",
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-gradient">Portal Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Alexander. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="rounded-xl glass border-white/10 gap-2" 
            disabled={loadingAI}
            onClick={handlePredict}
          >
            {loadingAI ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
            AI Insights
          </Button>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 gap-2 shadow-lg neon-glow">
                <Plus className="w-4 h-4" />
                New Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/10 text-white">
              <DialogHeader>
                <DialogTitle className="font-headline">Initialize Deal</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateDeal} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Customer Name</Label>
                  <Input placeholder="Search existing or type new..." className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Stock ID / VIN</Label>
                  <Input placeholder="Enter vehicle reference" className="bg-white/5 border-white/10" />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-primary">Start Workspace</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <KPISection />
      
      <AnalyticsSection />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-headline font-bold">Recent Leads</h2>
            <Button variant="link" className="text-primary p-0 h-auto" onClick={() => toast({ title: "Lead Directory", description: "Opening full database..." })}>View All</Button>
          </div>
          <div className="space-y-4">
            {[
              { name: 'John Doe', interest: 'Tesla Model 3', status: 'Hot', time: '2m ago' },
              { name: 'Sarah Wilson', interest: 'BMW X5', status: 'Warm', time: '15m ago' },
              { name: 'Mike Johnson', interest: 'Ford F-150', status: 'New', time: '1h ago' },
            ].map((lead, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                onClick={() => toast({ title: `Opening profile: ${lead.name}`, description: `Interest: ${lead.interest}` })}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center text-xs font-bold border border-white/5">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold group-hover:text-primary transition-colors">{lead.name}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{lead.interest}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-[10px] h-5 mb-1 bg-primary/5 text-primary border-primary/20">{lead.status}</Badge>
                  <p className="text-[10px] text-muted-foreground">{lead.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 overflow-hidden relative">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-headline font-bold">AI Strategy Advice</h2>
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          </div>
          <div className="space-y-4 relative z-10">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer">
              <h4 className="text-sm font-bold text-primary mb-1">Inventory Alert</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Demand for electric SUVs is projected to increase by 15% next month. Consider stocking more Audi e-tron models.</p>
            </div>
            <div className="p-4 rounded-xl bg-accent/5 border border-accent/10 hover:bg-accent/10 transition-colors cursor-pointer">
              <h4 className="text-sm font-bold text-accent mb-1">Pricing Opportunity</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Competitors in your area have increased Tesla Model 3 prices by 3%. You have room for a $1,200 margin increase.</p>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[60px]" />
        </div>
      </div>
    </div>
  );
}
