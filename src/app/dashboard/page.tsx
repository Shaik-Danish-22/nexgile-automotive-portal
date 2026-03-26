
"use client";

import React, { useState } from 'react';
import { KPISection } from '@/components/dashboard/KPISection';
import { AnalyticsSection } from '@/components/dashboard/AnalyticsSection';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Sparkles, BrainCircuit, Loader2, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getSalesPredictionInsights } from '@/ai/flows/sales-prediction-insights';
import { useStore } from '@/hooks/use-store';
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

export default function DashboardPage() {
  const { toast } = useToast();
  const { leads, inventory, createDeal } = useStore();
  const [loadingAI, setLoadingAI] = useState(false);
  const [dealDialogOpen, setDealDialogOpen] = useState(false);
  const [newDeal, setNewDeal] = useState({
    customerName: '',
    vehicleName: '',
    value: 0
  });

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
        description: "AI engine is currently analyzing live data. Please try again.",
      });
    } finally {
      setLoadingAI(false);
    }
  };

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeal.customerName || !newDeal.vehicleName) {
      toast({ variant: "destructive", title: "Missing Info", description: "Select a customer and vehicle." });
      return;
    }
    createDeal(newDeal);
    toast({
      title: "Deal Initialized",
      description: `Active deal desk workspace created for ${newDeal.customerName}.`,
    });
    setDealDialogOpen(false);
    setNewDeal({ customerName: '', vehicleName: '', value: 0 });
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-gradient">Portal Dashboard</h1>
          <p className="text-muted-foreground">System status: Online. NexGile AutoPilot active.</p>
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
          
          <Dialog open={dealDialogOpen} onOpenChange={setDealDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-primary hover:bg-primary/90 gap-2 shadow-lg neon-glow">
                <Plus className="w-4 h-4" />
                New Deal
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/10 text-white">
              <DialogHeader>
                <DialogTitle className="font-headline">Initialize Deal Desk</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateDeal} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Prospect Name</Label>
                  <Input 
                    placeholder="Search existing or type new..." 
                    className="bg-white/5 border-white/10" 
                    value={newDeal.customerName}
                    onChange={(e) => setNewDeal({...newDeal, customerName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Vehicle Reference</Label>
                  <Select value={newDeal.vehicleName} onValueChange={(v) => setNewDeal({...newDeal, vehicleName: v})}>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Select from stock..." />
                    </SelectTrigger>
                    <SelectContent className="glass-card border-white/10 text-white">
                      {inventory.map(v => (
                        <SelectItem key={v.id} value={v.name}>{v.name} ({v.price})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Target Value ($)</Label>
                  <Input 
                    type="number" 
                    placeholder="45000" 
                    className="bg-white/5 border-white/10"
                    onChange={(e) => setNewDeal({...newDeal, value: Number(e.target.value)})}
                  />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-primary">Launch Deal Workspace</Button>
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
            <h2 className="text-xl font-headline font-bold">Priority Leads</h2>
            <Button variant="link" className="text-primary p-0 h-auto group">
              Explore All <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="space-y-4">
            {leads.slice(0, 4).map((lead, i) => (
              <div 
                key={lead.id} 
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group cursor-pointer"
                onClick={() => toast({ title: "Opening Lead Desk", description: `Loading profile for ${lead.name}` })}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-xs font-bold border border-white/10">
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
            <div 
              className="p-4 rounded-xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors cursor-pointer group"
              onClick={() => toast({ title: "Strategic Alert", description: "Detailed market analysis loading..." })}
            >
              <h4 className="text-sm font-bold text-primary mb-1 flex items-center gap-2">
                Inventory Alert
                <Badge className="bg-primary/20 text-primary text-[8px] h-4">High Confidence</Badge>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Demand for electric SUVs is projected to increase by 15% next month. Consider stocking more Audi e-tron models.</p>
            </div>
            <div 
              className="p-4 rounded-xl bg-accent/5 border border-accent/10 hover:bg-accent/10 transition-colors cursor-pointer group"
              onClick={() => toast({ title: "Pricing Engine", description: "Calculating local competitive index..." })}
            >
              <h4 className="text-sm font-bold text-accent mb-1 flex items-center gap-2">
                Pricing Opportunity
                <Badge className="bg-accent/20 text-accent text-[8px] h-4">Immediate</Badge>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Competitors in your area have increased Tesla Model 3 prices by 3%. You have room for a $1,200 margin increase.</p>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[60px]" />
        </div>
      </div>
    </div>
  );
}
