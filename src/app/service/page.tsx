
"use client";

import React from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Wrench, Package, Plus, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const appointments = [
  { id: 1, time: '10:00 AM', customer: 'David Smith', service: 'Oil Change', status: 'In Progress', vehicle: 'Tesla Model 3' },
  { id: 2, time: '12:30 PM', customer: 'Mary Jane', service: 'Engine Check', status: 'Pending', vehicle: 'BMW X5' },
  { id: 3, time: '02:00 PM', customer: 'Carlos Kent', service: 'Brake Service', status: 'Ready', vehicle: 'Ford F-150' },
  { id: 4, time: '04:15 PM', customer: 'Sarah Connor', service: 'Tire Rotation', status: 'Pending', vehicle: 'Audi e-tron' },
];

const parts = [
  { name: 'Brake Pads', stock: 24, price: '$85.00', status: 'In Stock' },
  { name: 'Oil Filters', stock: 12, price: '$15.00', status: 'Low Stock' },
  { name: 'Headlight Bulb', stock: 0, price: '$45.00', status: 'Out of Stock' },
];

export default function ServicePage() {
  const { toast } = useToast();

  const handleComplete = (id: number) => {
    toast({
      title: "Service Completed",
      description: "Customer has been notified and vehicle is ready for pickup.",
    });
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
            <Button variant="outline" className="glass border-white/10 rounded-xl">
              <Package className="w-4 h-4 mr-2" />
              Order Parts
            </Button>
            <Button className="rounded-xl bg-primary shadow-lg neon-glow">
              <Plus className="w-4 h-4 mr-2" />
              Add Appointment
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-headline font-bold">Workshop Scheduler</h2>
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  Today, Oct 24
                </div>
              </div>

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
                      <Button size="icon" variant="ghost" className="hover:text-green-400" onClick={() => handleComplete(appt.id)}>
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
                  <div key={part.name} className="flex justify-between items-start">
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
                      <Button variant="link" className="p-0 h-auto text-[10px] uppercase font-bold text-accent">Restock</Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-8 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs uppercase font-bold tracking-widest">
                Full Parts Catalog
              </Button>
            </div>

            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-accent/10 to-transparent">
              <h2 className="text-lg font-headline font-bold mb-4">Service AI</h2>
              <p className="text-xs text-muted-foreground mb-4">Predictive maintenance suggests checking brakes for Tesla Model 3 (VIN 4829) due to high mileage alerts.</p>
              <Button size="sm" variant="outline" className="w-full rounded-lg glass border-white/10 gap-2">
                <Wrench className="w-3 h-3" />
                Run Health Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
