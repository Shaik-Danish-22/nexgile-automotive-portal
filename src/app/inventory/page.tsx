"use client";

import React from 'react';
import DashboardLayout from '@/app/dashboard/layout';
import { VehicleGrid } from '@/components/inventory/VehicleGrid';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Plus, LayoutGrid, List } from 'lucide-react';

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-headline font-bold text-gradient">Vehicle Inventory</h1>
            <p className="text-muted-foreground">Manage and track your dealership's stock in real-time.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button variant="outline" className="glass border-white/10 rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg neon-glow">
              <Plus className="w-4 h-4 mr-2" />
              Add Vehicle
            </Button>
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
            <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg bg-primary/20 text-primary border border-primary/20">
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg text-muted-foreground hover:bg-white/10">
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <VehicleGrid />
      </div>
    </DashboardLayout>
  );
}
