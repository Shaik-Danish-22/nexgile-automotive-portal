
"use client";

import React, { useState } from 'react';
import { useStore, Vehicle } from '@/hooks/use-store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Plus, Star, TrendingUp, Calendar, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
} from '@/components/ui/dialog';

export function VehicleGrid() {
  const { toast } = useToast();
  const { inventory, createDeal, removeVehicle } = useStore();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleAddToDeal = (v: Vehicle) => {
    createDeal({
      customerName: 'Quick Prospect',
      vehicleName: v.name,
      value: v.numericPrice
    });
    toast({
      title: "Vehicle Added",
      description: `${v.name} has been added to a new active deal desk.`,
    });
  };

  const handleRemove = (id: string, name: string) => {
    removeVehicle(id);
    toast({
      variant: "destructive",
      title: "Vehicle Removed",
      description: `${name} has been purged from inventory.`,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {inventory.map((v) => (
        <div key={v.id} className="glass-card overflow-hidden group relative flex flex-col hover:shadow-[0_0_50px_rgba(99,102,241,0.2)] transition-all duration-500 hover:-translate-y-1">
          <div className="p-8 flex-1 flex flex-col min-h-[280px] bg-gradient-to-br from-white/[0.03] to-transparent">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-2">
                <Badge className={cn(
                  "px-3 py-1 rounded-full text-[8px] uppercase font-bold tracking-widest border border-white/10",
                  v.status === 'Available' ? "bg-green-500/20 text-green-400" :
                  v.status === 'Sold' ? "bg-red-500/20 text-red-400" :
                  v.status === 'Incoming' ? "bg-cyan-500/20 text-cyan-400" :
                  "bg-yellow-500/20 text-yellow-400"
                )}>
                  {v.status}
                </Badge>
                <h3 className="font-headline font-bold text-2xl text-white group-hover:text-primary transition-colors leading-tight">{v.name}</h3>
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.2em] block">{v.type}</span>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gradient">{v.price}</div>
                <div className="flex items-center justify-end gap-1 mt-1 opacity-60">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs">{v.rating}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-6 p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-[10px] uppercase font-bold text-accent tracking-widest">{v.insights}</span>
            </div>

            <p className="text-xs text-muted-foreground mb-8 line-clamp-2 leading-relaxed">
              {v.desc}
            </p>

            <div className="mt-auto pt-6 border-t border-white/5 flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl glass border-white/10 text-[10px] uppercase font-bold"
                onClick={() => setSelectedVehicle(v)}
              >
                Inspect
              </Button>
              <Button 
                className="flex-1 rounded-xl bg-primary text-[10px] uppercase font-bold"
                onClick={() => handleAddToDeal(v)}
              >
                Create Deal
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                className="rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10"
                onClick={() => handleRemove(v.id, v.name)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ))}

      <Dialog open={!!selectedVehicle} onOpenChange={(open) => !open && setSelectedVehicle(null)}>
        <DialogContent className="glass-card border-white/10 text-white max-w-lg">
          {selectedVehicle && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-headline font-bold text-gradient">{selectedVehicle.name}</DialogTitle>
                <DialogDescription className="text-muted-foreground">Detailed technical specification and inventory status.</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] uppercase text-muted-foreground font-bold">Power Unit</p>
                    <p className="text-sm font-bold">{selectedVehicle.type}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] uppercase text-muted-foreground font-bold">List Price</p>
                    <p className="text-sm font-bold">{selectedVehicle.price}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Technical Overview</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedVehicle.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/5 flex gap-3">
                   <Button className="w-full bg-primary" onClick={() => handleAddToDeal(selectedVehicle)}>Initialize Deal Workspace</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
