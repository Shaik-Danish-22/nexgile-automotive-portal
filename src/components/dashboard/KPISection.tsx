"use client";

import React from 'react';
import { TrendingUp, Car, Users, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const kpis = [
  {
    title: 'Revenue',
    value: '$124,563',
    change: '+24.5%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-indigo-400',
    bg: 'bg-indigo-400/10'
  },
  {
    title: 'Vehicles Sold',
    value: '342',
    change: '+12.3%',
    trend: 'up',
    icon: Car,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10'
  },
  {
    title: 'Active Customers',
    value: '8,941',
    change: '+5.2%',
    trend: 'up',
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10'
  },
  {
    title: 'Service Appointments',
    value: '58',
    change: '-2.1%',
    trend: 'down',
    icon: Calendar,
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10'
  }
];

export function KPISection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <div 
          key={kpi.title}
          className="glass-card rounded-2xl p-6 cursor-pointer group active:scale-95 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={cn("p-3 rounded-xl", kpi.bg)}>
              <kpi.icon className={cn("w-6 h-6", kpi.color)} />
            </div>
            <div className={cn(
              "flex items-center gap-1 text-sm font-bold",
              kpi.trend === 'up' ? "text-green-400" : "text-red-400"
            )}>
              {kpi.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {kpi.change}
            </div>
          </div>
          <div>
            <h3 className="text-muted-foreground text-sm font-medium mb-1">{kpi.title}</h3>
            <p className="text-3xl font-headline font-bold">{kpi.value}</p>
          </div>
          <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div 
              className={cn("h-full rounded-full transition-all duration-1000 w-0 group-hover:w-2/3", kpi.color.replace('text', 'bg'))}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
