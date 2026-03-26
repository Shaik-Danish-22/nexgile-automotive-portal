
"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { KPISection } from '@/components/dashboard/KPISection';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Sparkles, BrainCircuit, Loader2, ArrowRight, Activity, Clock } from 'lucide-react';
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
  const { leads, inventory, createDeal, activityLog } = useStore();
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
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Portal Dashboard</h1>
            <p className="text-muted-foreground">Live operational throughput and deal desk status.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              className="rounded-xl glass border-white/10 gap-2" 
              disabled={loadingAI}
              onClick={handlePredict}
            >
              {loadingAI ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
              AI Scan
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
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-card rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-headline font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Recent Activity
              </h2>
              <Button variant="link" className="text-xs text-muted-foreground p-0 h-auto">View Full History</Button>
            </div>
            <div className="space-y-4">
              {activityLog.length === 0 ? (
                <p className="text-center py-10 text-muted-foreground text-sm italic">No recent activity recorded.</p>
              ) : (
                activityLog.map((act) => (
                  <div key={act.id} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors mt-1">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm font-bold text-white">{act.title}</h4>
                        <span className="text-[10px] text-muted-foreground font-mono">{act.timestamp}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{act.description}</p>
                    </div>
                    <Badge variant="outline" className="text-[8px] uppercase tracking-tighter h-5 bg-white/5">{act.type}</Badge>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 overflow-hidden relative group">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-headline font-bold">Priority Leads</h2>
                <Badge className="bg-primary/20 text-primary text-[10px]">{leads.length} Active</Badge>
              </div>
              <div className="space-y-4">
                {leads.slice(0, 4).map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-[10px] font-bold border border-white/10">
                        {lead.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-bold">{lead.name}</p>
                        <p className="text-[9px] text-muted-foreground uppercase">{lead.interest}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[8px] h-4 bg-primary/5 text-primary border-primary/20">{lead.status}</Badge>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:text-white">
                Open CRM Dashboard <ArrowRight className="w-3 h-3 ml-2" />
              </Button>
            </div>

            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-accent/10 to-transparent">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-accent" />
                <h2 className="text-lg font-headline font-bold">AutoPilot AI</h2>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-6">Demand for electric SUVs is up 15%. Consider boosting inventory for Audi e-tron models.</p>
              <Button size="sm" className="w-full bg-accent text-black font-bold rounded-xl hover:bg-accent/90">Run Optimization</Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
