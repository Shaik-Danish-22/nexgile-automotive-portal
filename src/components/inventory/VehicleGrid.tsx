
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useStore, Vehicle } from '@/hooks/use-store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Eye, Plus, Calendar, Star, TrendingUp, Info, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';

export function VehicleGrid() {
  const { toast } = useToast();
  const { inventory, addToDeal, removeVehicle } = useStore();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showDriveModal, setShowDriveModal] = useState(false);

  const handleAddToDeal = (name: string) => {
    addToDeal();
    toast({
      title: "Vehicle Added",
      description: `${name} has been added to your active deal desk.`,
    });
  };

  const handleRemove = (id: string, name: string) => {
    removeVehicle(id);
    toast({
      title: "Vehicle Removed",
      description: `${name} has been purged from inventory.`,
    });
  };

  const handleBookDrive = (name: string) => {
    setShowDriveModal(false);
    toast({
      title: "Test Drive Requested",
      description: `A concierge will contact the client for the ${name} drive shortly.`,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {inventory.map((v) => (
        <div key={v.id} className="glass-card overflow-hidden group relative flex flex-col hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]">
          <div className="relative h-72 w-full overflow-hidden">
            <Image 
              src={v.image || "https://picsum.photos/seed/car/800/600"} 
              alt={v.name} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint={v.hint || "Car Vehicle"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            
            <div className="absolute top-6 left-6">
              <Badge className={cn(
                "px-4 py-1.5 rounded-full text-[10px] uppercase font-bold tracking-widest border border-white/10",
                v.status === 'Available' ? "bg-green-500/20 text-green-400" :
                v.status === 'Sold' ? "bg-red-500/20 text-red-400" :
                v.status === 'Incoming' ? "bg-cyan-500/20 text-cyan-400" :
                "bg-yellow-500/20 text-yellow-400"
              )}>
                {v.status}
              </Badge>
            </div>

            <div className="absolute top-6 right-6 flex gap-2">
              <div className="glass p-2 rounded-2xl flex items-center gap-1.5 border-white/10">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold text-white">{v.rating}</span>
              </div>
              <Button size="icon" variant="ghost" className="glass h-8 w-8 rounded-full border-white/10 text-red-400 hover:bg-red-500/20" onClick={() => handleRemove(v.id, v.name)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <Button 
                size="sm" 
                className="flex-1 rounded-2xl bg-white text-black hover:bg-white/90 font-bold"
                onClick={() => setSelectedVehicle(v)}
              >
                <Eye className="w-4 h-4 mr-2" />
                Showroom View
              </Button>
              <Button size="icon" variant="secondary" className="rounded-2xl glass border-white/10 h-10 w-10" onClick={() => handleAddToDeal(v.name)}>
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          <div className="p-8 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline font-bold text-2xl text-white group-hover:text-primary transition-colors">{v.name}</h3>
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.2em] mt-1 block">{v.type}</span>
              </div>
              <div className="text-2xl font-bold text-gradient">{v.price}</div>
            </div>
            
            <div className="flex items-center gap-2 mb-8 p-3 rounded-2xl bg-white/[0.03] border border-white/5">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-[10px] uppercase font-bold text-accent tracking-widest">{v.insights}</span>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-[10px] uppercase font-bold tracking-widest hover:bg-white/5 rounded-full px-4 w-full"
                onClick={() => { setSelectedVehicle(v); setShowDriveModal(true); }}
              >
                <Calendar className="w-3.5 h-3.5 mr-2 text-primary" />
                Book Test Drive
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Showroom Detail Modal */}
      <Dialog open={!!selectedVehicle && !showDriveModal} onOpenChange={(open) => !open && setSelectedVehicle(null)}>
        <DialogContent className="glass-card border-white/10 text-white max-w-2xl">
          {selectedVehicle && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-headline font-bold text-gradient">{selectedVehicle.name}</DialogTitle>
                <DialogDescription className="text-muted-foreground">{selectedVehicle.type} • {selectedVehicle.price}</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
                <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
                  <Image src={selectedVehicle.image || ""} alt={selectedVehicle.name} fill className="object-cover" />
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Vehicle Specs
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedVehicle.desc}
                  </p>
                  <div className="pt-4 flex gap-2">
                    <Button variant="outline" className="flex-1 rounded-xl glass border-white/10">Compare</Button>
                    <Button className="flex-1 rounded-xl bg-primary" onClick={() => handleAddToDeal(selectedVehicle.name)}>Create Deal</Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Test Drive Modal */}
      <Dialog open={showDriveModal} onOpenChange={setShowDriveModal}>
        <DialogContent className="glass-card border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="font-headline">Schedule Test Drive</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
              <p className="text-xs text-muted-foreground mb-2">Selected Vehicle</p>
              <p className="font-bold">{selectedVehicle?.name}</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <p className="text-xs text-muted-foreground">Select Date</p>
              <div className="grid grid-cols-3 gap-2">
                {['Tomorrow', 'Oct 26', 'Oct 27'].map(d => (
                  <Button key={d} variant="outline" size="sm" className="bg-white/5 border-white/10">{d}</Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button className="w-full bg-primary" onClick={() => handleBookDrive(selectedVehicle?.name || "")}>Confirm Schedule</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
