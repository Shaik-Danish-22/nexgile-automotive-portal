
"use client";

import React, { useState, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const rawData = {
  '1W': [
    { name: 'Mon', revenue: 12000, target: 10000 },
    { name: 'Tue', revenue: 15000, target: 10000 },
    { name: 'Wed', revenue: 11000, target: 11000 },
    { name: 'Thu', revenue: 18000, target: 11000 },
    { name: 'Fri', revenue: 22000, target: 12000 },
    { name: 'Sat', revenue: 25000, target: 15000 },
    { name: 'Sun', revenue: 21000, target: 12000 },
  ],
  '1M': [
    { name: 'W1', revenue: 45000, target: 40000 },
    { name: 'W2', revenue: 52000, target: 40000 },
    { name: 'W3', revenue: 48000, target: 45000 },
    { name: 'W4', revenue: 61000, target: 45000 },
  ],
  '3M': [
    { name: 'Jan', revenue: 145000, target: 140000 },
    { name: 'Feb', revenue: 152000, target: 140000 },
    { name: 'Mar', revenue: 148000, target: 145000 },
  ],
  '1Y': [
    { name: 'Q1', revenue: 450000, target: 400000 },
    { name: 'Q2', revenue: 520000, target: 400000 },
    { name: 'Q3', revenue: 480000, target: 450000 },
    { name: 'Q4', revenue: 610000, target: 450000 },
  ]
};

const inventoryData = [
  { category: 'EVs', count: 45, color: '#6366F1' },
  { category: 'SUVs', count: 32, color: '#22D3EE' },
  { category: 'Sedans', count: 28, color: '#8B5CF6' },
  { category: 'Trucks', count: 12, color: '#10B981' },
];

export function AnalyticsSection() {
  const [timeframe, setTimeframe] = useState<keyof typeof rawData>('1M');

  const chartData = useMemo(() => rawData[timeframe], [timeframe]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 glass-card rounded-2xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl font-headline font-bold">Revenue Trends</h2>
            <p className="text-sm text-muted-foreground">Monitoring sales throughput over {timeframe}</p>
          </div>
          <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as any)} className="w-full md:w-auto">
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="1W">1W</TabsTrigger>
              <TabsTrigger value="1M">1M</TabsTrigger>
              <TabsTrigger value="3M">3M</TabsTrigger>
              <TabsTrigger value="1Y">1Y</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} tickFormatter={(val) => `$${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#6366F1" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                animationDuration={1000}
              />
              <Area 
                type="monotone" 
                dataKey="target" 
                stroke="#22D3EE" 
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-xl font-headline font-bold mb-1">Inventory Velocity</h2>
        <p className="text-sm text-muted-foreground mb-8">Current stock distribution</p>
        
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventoryData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="category" type="category" axisLine={false} tickLine={false} tick={{fill: '#fff', fontSize: 12}} width={60} />
              <Tooltip cursor={{fill: '#ffffff05'}} contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                {inventoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4 mt-4">
          {inventoryData.map((item) => (
            <div key={item.category} className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}} />
                <span>{item.category}</span>
              </div>
              <span className="font-bold">{item.count} units</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
