
"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { useStore } from '@/hooks/use-store';
import { Calculator, Send, CheckCircle, UserPlus, FileText, ChevronRight, Loader2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function SalesPage() {
  const { toast } = useToast();
  const { addActivity, leads } = useStore();
  const [price, setPrice] = useState(45000);
  const [downPayment, setDownPayment] = useState(5000);
  const [term, setTerm] = useState(60);
  const [apr, setApr] = useState(4.5);
  const [generatingQuote, setGeneratingQuote] = useState(false);

  const monthlyPayment = React.useMemo(() => {
    const p = price - downPayment;
    const r = (apr / 100) / 12;
    const n = term;
    if (r === 0) return (p / n).toFixed(2);
    return ((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)).toFixed(2);
  }, [price, downPayment, term, apr]);

  const handleAction = (type: string, details: string) => {
    addActivity({
      type: 'quote',
      title: type,
      description: details
    });
    toast({
      title: `${type} Successful`,
      description: details,
    });
  };

  const handleGenerateQuote = () => {
    setGeneratingQuote(true);
    setTimeout(() => {
      setGeneratingQuote(false);
      handleAction('Quote Generated', `Financing proposal created for target value $${price.toLocaleString()}`);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Deal Desk</h1>
            <p className="text-muted-foreground">Manage leads and build precise financial configurations.</p>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-primary shadow-lg neon-glow">
                <UserPlus className="w-4 h-4 mr-2" />
                Capture Prospect
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card border-white/10 text-white">
              <DialogHeader>
                <DialogTitle className="font-headline">Add New Prospect</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Prospect Name" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Interested In</Label>
                  <Input placeholder="Model Preference" className="bg-white/5 border-white/10" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full bg-primary" onClick={() => handleAction('Lead Creation', 'New prospect added to sales pipeline')}>Create Lead</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-headline font-bold mb-6">Active Pipeline</h2>
              <div className="rounded-xl border border-white/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Interest</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id} className="hover:bg-white/5 cursor-pointer group">
                        <TableCell className="font-bold">{lead.name}</TableCell>
                        <TableCell className="text-muted-foreground">{lead.interest}</TableCell>
                        <TableCell className="text-xs uppercase tracking-wider">{lead.source}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn(
                            "text-[10px]",
                            lead.status === 'Hot' ? "bg-red-500/10 text-red-400" :
                            lead.status === 'Negotiating' ? "bg-primary/10 text-primary" :
                            "bg-white/10 text-muted-foreground"
                          )}>
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="group-hover:text-primary" onClick={() => handleAction('Prospect Contacted', `Logged call/email with ${lead.name}`)}>
                            <Send className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-headline font-bold">Conversion Cycle</h2>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">Certified Metrics</Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Conversion Rate', value: '18.4%', trend: '+2.1%' },
                  { label: 'Avg Deal Size', value: '$34.2k', trend: '+1.5k' },
                  { label: 'Close Ratio', value: '24%', trend: '+4%' },
                  { label: 'Retention', value: '88%', trend: '+2%' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-xl font-headline font-bold">{stat.value}</p>
                    <p className="text-[10px] text-green-400 font-bold">{stat.trend}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-primary/10 to-transparent">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Calculator className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-headline font-bold">Deal Architect</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Target Price</span>
                    <span>${price.toLocaleString()}</span>
                  </div>
                  <Slider 
                    value={[price]} 
                    min={15000} 
                    max={150000} 
                    step={1000} 
                    onValueChange={(v) => setPrice(v[0])}
                    className="cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Capital Injection</span>
                    <span>${downPayment.toLocaleString()}</span>
                  </div>
                  <Slider 
                    value={[downPayment]} 
                    min={0} 
                    max={20000} 
                    step={500} 
                    onValueChange={(v) => setDownPayment(v[0])}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-muted-foreground">Term (Mo)</label>
                    <Input 
                      type="number" 
                      value={term} 
                      onChange={(e) => setTerm(Number(e.target.value))}
                      className="bg-white/5 border-white/10 h-9 rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-muted-foreground">APR %</label>
                    <Input 
                      type="number" 
                      value={apr} 
                      onChange={(e) => setApr(Number(e.target.value))}
                      className="bg-white/5 border-white/10 h-9 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 text-center">
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Service Payment Estimate</p>
                  <p className="text-4xl font-headline font-bold text-gradient">${monthlyPayment}</p>
                </div>

                <div className="grid grid-cols-1 gap-2 pt-4">
                  <Button 
                    className="rounded-xl bg-primary hover:bg-primary/90 py-6" 
                    disabled={generatingQuote}
                    onClick={handleGenerateQuote}
                  >
                    {generatingQuote ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
                    Build Quote
                  </Button>
                  <Button variant="outline" className="rounded-xl glass border-white/10" onClick={() => handleAction('Comparative Analysis', 'Generating lease vs buy scenarios...')}>
                    Comparative Scenarios
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
