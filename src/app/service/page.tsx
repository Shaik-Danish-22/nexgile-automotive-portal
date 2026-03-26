
"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Package, Plus, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useStore } from '@/hooks/use-store';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function ServicePage() {
  const { toast } = useToast();
  const { appointments, addAppointment, updateAppointmentStatus, parts, orderPart } = useStore();
  const [newAppt, setNewAppt] = useState({ customer: '', vehicle: '', service: '', time: '09:00 AM' });

  const handleAddAppointment = () => {
    if (!newAppt.customer || !newAppt.vehicle) return;
    addAppointment({
        ...newAppt,
        status: 'Pending',
        diagnostic: 'Incoming check required.'
    });
    toast({ title: "Appointment Scheduled", description: "Vehicle added to workshop queue." });
    setNewAppt({ customer: '', vehicle: '', service: '', time: '09:00 AM' });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Service Center</h1>
            <p className="text-muted-foreground">Workshop scheduling and parts inventory management.</p>
          </div>
          <div className="flex gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-primary shadow-lg neon-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Appointment
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/10 text-white">
                <DialogHeader>
                  <DialogTitle className="font-headline">Schedule Workshop Slot</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Customer Name</Label>
                    <Input className="bg-white/5" value={newAppt.customer} onChange={(e) => setNewAppt({...newAppt, customer: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Vehicle Reference</Label>
                    <Input className="bg-white/5" value={newAppt.vehicle} onChange={(e) => setNewAppt({...newAppt, vehicle: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Input className="bg-white/5" value={newAppt.service} onChange={(e) => setNewAppt({...newAppt, service: e.target.value})} />
                  </div>
                </div>
                <DialogFooter>
                  <Button className="w-full bg-primary" onClick={handleAddAppointment}>Book Slot</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-headline font-bold mb-8">Workshop Scheduler</h2>
              <div className="space-y-4">
                {appointments.map((appt) => (
                  <div key={appt.id} className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all group">
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-primary/10 border border-primary/20 w-24">
                      <Clock className="w-4 h-4 text-primary mb-1" />
                      <span className="text-xs font-bold text-primary">{appt.time}</span>
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                        <h4 className="font-bold">{appt.customer}</h4>
                        <Badge variant="outline" className="text-[10px] w-fit mx-auto md:mx-0">{appt.vehicle}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{appt.service}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <Badge className={cn(
                        "text-[10px] px-3 py-1",
                        appt.status === 'In Progress' ? "bg-primary/20 text-primary" :
                        appt.status === 'Ready' ? "bg-green-500/20 text-green-400" :
                        "bg-white/5 text-muted-foreground"
                      )}>
                        {appt.status}
                      </Badge>
                      <Button size="icon" variant="ghost" className="hover:text-green-400" onClick={() => {
                        updateAppointmentStatus(appt.id, 'Ready');
                        toast({ title: "Status Updated", description: "Vehicle marked as ready for pickup." });
                      }}>
                        <CheckCircle2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-headline font-bold mb-6">Parts Inventory</h2>
              <div className="space-y-6">
                {parts.map((part) => (
                  <div key={part.id} className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-bold mb-1">{part.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">{part.stock} in stock</span>
                        <Badge className={cn(
                          "text-[9px] h-4",
                          part.status === 'In Stock' ? "bg-green-500/10 text-green-400" :
                          part.status === 'Low Stock' ? "bg-yellow-500/10 text-yellow-400" :
                          "bg-red-500/10 text-red-400"
                        )}>
                          {part.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{part.price}</p>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-[10px] uppercase font-bold text-accent"
                        onClick={() => {
                            orderPart(part.id, 10);
                            toast({ title: "Restock Ordered", description: "10 units added to logistics queue." });
                        }}
                      >
                        Restock
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
