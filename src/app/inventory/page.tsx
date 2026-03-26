
"use client";

import React, { useState } from 'react';
import { useStore, Vehicle } from '@/hooks/use-store';
import DashboardLayout from '@/app/dashboard/layout';
import { VehicleGrid } from '@/components/inventory/VehicleGrid';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Plus, LayoutGrid, List } from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetDescription
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function InventoryPage() {
  const { toast } = useToast();
  const { addVehicle } = useStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [newVehicle, setNewVehicle] = useState({
    make: '',
    model: '',
    price: '',
    type: 'Electric'
  });

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVehicle.make || !newVehicle.model) return;
    
    addVehicle({
      name: `${newVehicle.make} ${newVehicle.model}`,
      price: `$${newVehicle.price}`,
      numericPrice: parseInt(newVehicle.price) || 0,
      status: 'Available',
      type: newVehicle.type,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800&h=600",
      hint: "Car Vehicle",
      rating: 5.0,
      insights: "New Entry",
      desc: "Fresh inventory recently added to the dealership system."
    });

    toast({
      title: "Vehicle Added",
      description: `${newVehicle.make} ${newVehicle.model} is now in stock.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Vehicle Inventory</h1>
            <p className="text-muted-foreground">Manage and track your dealership's stock in real-time.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="glass border-white/10 rounded-xl">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent className="glass-card border-white/10 text-white">
                <SheetHeader>
                  <SheetTitle className="text-white font-headline">Inventory Filters</SheetTitle>
                  <SheetDescription className="text-muted-foreground">Narrow down your search results.</SheetDescription>
                </SheetHeader>
                <div className="space-y-6 py-6">
                  <div className="space-y-2">
                    <Label>Condition</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="rounded-lg bg-white/5 border-white/10">New</Button>
                      <Button variant="outline" size="sm" className="rounded-lg bg-white/5 border-white/10">Pre-Owned</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Powertrain</Label>
                    <div className="space-y-2">
                      {['Electric', 'Hybrid', 'ICE'].map(type => (
                        <div key={type} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-primary/50 cursor-pointer transition-all">
                          <span className="text-sm">{type}</span>
                          <div className="w-2 h-2 rounded-full bg-primary/20" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <Button className="w-full bg-primary rounded-xl">Apply Filters</Button>
                </div>
              </SheetContent>
            </Sheet>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg neon-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-white/10 text-white">
                <DialogHeader>
                  <DialogTitle className="text-white font-headline">Register New Vehicle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddVehicle} className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="make">Make</Label>
                      <Input id="make" placeholder="Tesla" className="bg-white/5 border-white/10" value={newVehicle.make} onChange={e => setNewVehicle({...newVehicle, make: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model">Model</Label>
                      <Input id="model" placeholder="Model 3" className="bg-white/5 border-white/10" value={newVehicle.model} onChange={e => setNewVehicle({...newVehicle, model: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input id="price" placeholder="45000" type="number" className="bg-white/5 border-white/10" value={newVehicle.price} onChange={e => setNewVehicle({...newVehicle, price: e.target.value})} />
                  </div>
                  <DialogFooter className="pt-4">
                    <Button type="submit" className="w-full bg-primary">Create Entry</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-card rounded-2xl">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by make, model, or VIN..." 
              className="pl-10 h-10 rounded-xl bg-white/5 border-white/10"
            />
          </div>
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
            <Button 
              size="icon" 
              variant="ghost" 
              className={cn("h-8 w-8 rounded-lg transition-all", viewMode === 'grid' ? "bg-primary/20 text-primary border border-primary/20" : "text-muted-foreground")}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost" 
              className={cn("h-8 w-8 rounded-lg transition-all", viewMode === 'list' ? "bg-primary/20 text-primary border border-primary/20" : "text-muted-foreground")}
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <VehicleGrid />
      </div>
    </DashboardLayout>
  );
}
