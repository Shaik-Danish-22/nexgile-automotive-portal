
"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import { UserPlus, Send, Calculator, FileText } from 'lucide-react';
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
  const { addActivity, leads, updateLeadStatus, addLead } = useStore();
  const [price, setPrice] = useState(45000);
  const [downPayment, setDownPayment] = useState(5000);
  const [term, setTerm] = useState(60);
  const [apr, setApr] = useState(4.5);
  
  const [prospect, setProspect] = useState({ name: '', interest: '', source: 'Direct' });

  const monthlyPayment = React.useMemo(() => {
    const p = price - downPayment;
    const r = (apr / 100) / 12;
    const n = term;
    if (r === 0) return (p / n).toFixed(2);
    return ((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)).toFixed(2);
  }, [price, downPayment, term, apr]);

  const handleCaptureProspect = () => {
    if (!prospect.name || !prospect.interest) {
        toast({ variant: "destructive", title: "Missing Data", description: "Name and interest required." });
        return;
    }
    addLead({
        name: prospect.name,
        interest: prospect.interest,
        source: prospect.source,
        status: 'Warm'
    });
    toast({ title: "Lead Captured", description: "Prospect added to sales pipeline." });
    setProspect({ name: '', interest: '', source: 'Direct' });
  };

  const handleStatusCycle = (id: string, current: string) => {
    const nextStatusMap: Record<string, string> = {
        'Cold': 'Warm',
        'Warm': 'Hot',
        'Hot': 'Negotiating',
        'Negotiating': 'Converted',
        'Converted': 'Warm'
    };
    updateLeadStatus(id, nextStatusMap[current] as any);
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
                  <Input 
                    placeholder="Prospect Name" 
                    className="bg-white/5 border-white/10" 
                    value={prospect.name}
                    onChange={(e) => setProspect({...prospect, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Interested In</Label>
                  <Input 
                    placeholder="Model Preference" 
                    className="bg-white/5 border-white/10" 
                    value={prospect.interest}
                    onChange={(e) => setProspect({...prospect, interest: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full bg-primary" onClick={handleCaptureProspect}>Create Lead Entry</Button>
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
                          <Badge 
                            variant="outline" 
                            className={cn(
                                "text-[10px] cursor-pointer",
                                lead.status === 'Hot' ? "bg-red-500/10 text-red-400" :
                                lead.status === 'Converted' ? "bg-green-500/10 text-green-400" :
                                lead.status === 'Negotiating' ? "bg-primary/10 text-primary" :
                                "bg-white/10 text-muted-foreground"
                            )}
                            onClick={() => handleStatusCycle(lead.id, lead.status)}
                          >
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="group-hover:text-primary" onClick={() => {
                            addActivity({ type: 'lead', title: 'Prospect Contacted', description: `Logged outreach for ${lead.name}` });
                            toast({ title: "Contact Logged", description: `Outreach recorded for ${lead.name}` });
                          }}>
                            <Send className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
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

                <div className="pt-4 mt-4 border-t border-white/10 text-center">
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Service Payment Estimate</p>
                  <p className="text-4xl font-headline font-bold text-gradient">${monthlyPayment}</p>
                </div>

                <Button 
                    className="w-full rounded-xl bg-primary hover:bg-primary/90 py-6" 
                    onClick={() => {
                        addActivity({ type: 'quote', title: 'Quote Built', description: `Financial proposal generated for $${monthlyPayment}/mo` });
                        toast({ title: "Quote Generated", description: "Proposal added to activity history." });
                    }}
                >
                    <FileText className="w-4 h-4 mr-2" />
                    Build Proposal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
