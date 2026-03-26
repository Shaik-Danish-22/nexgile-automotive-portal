
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useStore } from '@/hooks/use-store';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  Wrench, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { role } = useStore();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard', roles: ['Admin', 'Sales Manager', 'Service Manager'] },
    { name: 'Inventory', icon: Car, href: '/inventory', roles: ['Admin', 'Sales Manager'] },
    { name: 'Sales & Leads', icon: Zap, href: '/sales', roles: ['Admin', 'Sales Manager'] },
    { name: 'Service Center', icon: Wrench, href: '/service', roles: ['Admin', 'Service Manager'] },
    { name: 'Customers', icon: Users, href: '/customers', roles: ['Admin', 'Sales Manager'] },
    { name: 'Analytics', icon: TrendingUp, href: '/analytics', roles: ['Admin', 'Sales Manager', 'Service Manager'] },
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full glass border-r z-50 transition-all duration-500",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex flex-col h-full">
        <div className="p-8 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg neon-glow rotate-3 transition-transform">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="font-headline font-bold text-2xl tracking-tight text-white">NexGile</span>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg neon-glow">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-8">
          {filteredItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <div className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative",
                pathname === item.href 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/[0.03] hover:text-white"
              )}>
                {pathname === item.href && (
                  <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full" />
                )}
                <item.icon className={cn("w-5 h-5 shrink-0 transition-transform", pathname === item.href ? "scale-110" : "group-hover:scale-110")} />
                {!collapsed && <span className="font-medium text-sm tracking-wide">{item.name}</span>}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 bg-black/20">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setCollapsed(!collapsed)}
            className="w-full hover:bg-white/5 rounded-2xl h-12 mb-4"
          >
            {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </Button>

          {!collapsed && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 blur-3xl -translate-y-12 translate-x-12 group-hover:translate-x-0 transition-transform duration-700" />
              <div className="flex items-center gap-2 mb-2 relative z-10">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[9px] uppercase font-bold text-white tracking-widest">Workspace: {role}</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed relative z-10">NexGile AutoPilot active.</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export { Sidebar };
