
"use client";

import React from 'react';
import { useStore, type UserRole } from '@/hooks/use-store';
import { Bell, Search, User, Sparkles, ShieldCheck, ShoppingCart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

export function Navbar() {
  const { deals, role, setRole } = useStore();

  return (
    <nav className="sticky top-0 z-40 w-full h-16 border-b border-white/5 bg-[#0A0A0F]/50 backdrop-blur-xl flex items-center justify-between px-6 md:px-10">
      <div className="flex items-center gap-6 flex-1">
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search inventory, leads, or deals..." 
            className="pl-10 h-10 rounded-full bg-white/5 border-white/10 focus:ring-primary/20 transition-all w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="rounded-full border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 gap-2 h-9 px-4 border text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Role: {role}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-card border-white/10 text-white w-56">
            <DropdownMenuLabel>Switch Workspaces</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5" />
            {(['Admin', 'Sales Manager', 'Service Manager'] as UserRole[]).map((r) => (
              <DropdownMenuItem 
                key={r} 
                onClick={() => setRole(r)}
                className="hover:bg-primary/20 cursor-pointer"
              >
                {r}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="hidden lg:flex rounded-full border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 gap-2 h-9 px-4 border">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-tight">Active Deals: {deals.length}</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl text-gradient">Active Deal Workspace</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              {deals.length === 0 ? (
                <p className="text-center text-muted-foreground italic">No active deals in pipeline.</p>
              ) : (
                deals.map((deal) => (
                  <div key={deal.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold">{deal.customerName}</p>
                      <p className="text-[10px] text-muted-foreground">{deal.vehicleName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-accent">${deal.value.toLocaleString()}</p>
                      <Badge variant="outline" className="text-[8px]">{deal.status}</Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </DialogContent>
        </Dialog>

        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/5 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#0A0A0F]" />
          </Button>
        </div>

        <div className="flex items-center gap-3 pl-2 ml-2 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold">Alexander Smith</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{role}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center border border-white/10 cursor-pointer hover:opacity-80 transition-opacity">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </nav>
  );
}
