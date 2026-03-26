"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  Wrench, 
  TrendingUp, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Inventory', icon: Car, href: '/inventory' },
  { name: 'Sales & Leads', icon: Zap, href: '/sales' },
  { name: 'Service Center', icon: Wrench, href: '/service' },
  { name: 'Customers', icon: Users, href: '/customers' },
  { name: 'Analytics', icon: TrendingUp, href: '/analytics' },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full glass-card border-r z-50 transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex flex-col h-full">
        <div className="p-6 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg neon-glow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-headline font-bold text-lg tracking-tight">NexGile</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 mx-auto rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg neon-glow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-2 mt-4">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "flex items-center gap-4 px-3 py-3 rounded-xl transition-all group",
                pathname === item.href 
                  ? "bg-primary/20 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}>
                <item.icon className={cn("w-5 h-5 shrink-0 transition-transform", pathname === item.href ? "scale-110" : "group-hover:scale-110")} />
                {!collapsed && <span className="font-medium text-sm">{item.name}</span>}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCollapsed(!collapsed)}
            className="w-full hover:bg-white/5"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </Button>
          {!collapsed && (
            <div className="mt-4 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Premium Plan</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">NexGile AutoPilot AI v2.4 active.</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
