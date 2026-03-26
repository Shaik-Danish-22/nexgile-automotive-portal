
"use client";

import React, { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  ComposedChart,
  Line
} from 'recharts';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const rawData = {
  '1W': [
    { name: 'Mon', high: 12000, low: 8000, open: 9000, close: 11000 },
    { name: 'Tue', high: 15000, low: 10000, open: 11000, close: 14000 },
    { name: 'Wed', high: 11000, low: 7000, open: 10000, close: 8500 },
    { name: 'Thu', high: 18000, low: 12000, open: 13000, close: 17000 },
    { name: 'Fri', high: 22000, low: 15000, open: 16000, close: 21000 },
    { name: 'Sat', high: 25000, low: 18000, open: 20000, close: 24000 },
    { name: 'Sun', high: 21000, low: 14000, open: 16000, close: 19000 },
  ],
  '1M': [
    { name: 'Week 1', high: 45000, low: 35000, open: 38000, close: 42000 },
    { name: 'Week 2', high: 52000, low: 40000, open: 42000, close: 50000 },
    { name: 'Week 3', high: 48000, low: 38000, open: 45000, close: 40000 },
    { name: 'Week 4', high: 61000, low: 45000, open: 50000, close: 58000 },
  ],
  '1Y': [
    { name: 'Q1', high: 450000, low: 350000, open: 380000, close: 420000 },
    { name: 'Q2', high: 520000, low: 400000, open: 420000, close: 500000 },
    { name: 'Q3', high: 480000, low: 380000, open: 450000, close: 400000 },
    { name: 'Q4', high: 610000, low: 450000, open: 500000, close: 580000 },
  ]
};

export function AnalyticsSection() {
  const [timeframe, setTimeframe] = useState<keyof typeof rawData>('1M');
  const chartData = useMemo(() => {
    return rawData[timeframe].map(d => ({
      ...d,
      // Calculate range for candle appearance
      range: [d.low, d.high],
      body: [Math.min(d.open, d.close), Math.max(d.open, d.close)],
      isPositive: d.close >= d.open
    }));
  }, [timeframe]);

  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl font-headline font-bold text-gradient">Revenue Performance</h2>
            <p className="text-sm text-muted-foreground tracking-tight">Market activity visualization: {timeframe}</p>
          </div>
          <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as any)} className="w-full md:w-auto">
            <TabsList className="bg-white/5 border border-white/10 rounded-xl">
              <TabsTrigger value="1W" className="data-[state=active]:bg-primary rounded-lg">1W</TabsTrigger>
              <TabsTrigger value="1M" className="data-[state=active]:bg-primary rounded-lg">1M</TabsTrigger>
              <TabsTrigger value="1Y" className="data-[state=active]:bg-primary rounded-lg">1Y</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} tickFormatter={(val) => `$${val >= 1000 ? (val/1000).toFixed(0) + 'k' : val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#fff' }}
              />
              {/* Vertical line (Wick) */}
              <Bar dataKey="range" fill="none" strokeWidth={1} stroke="#ffffff30" barSize={1} />
              {/* Candle Body */}
              <Bar dataKey="body" barSize={20}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isPositive ? '#10B981' : '#EF4444'} />
                ))}
              </Bar>
              <Line type="monotone" dataKey="close" stroke="#6366F1" strokeWidth={2} dot={{ r: 4, fill: '#6366F1' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
