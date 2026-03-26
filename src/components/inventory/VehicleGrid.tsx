
"use client";

import React from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Eye, Plus, Calendar, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const vehicles = [
  {
    id: 'v1',
    name: 'Tesla Model 3',
    price: '$42,000',
    status: 'Available',
    type: 'Electric',
    image: PlaceHolderImages.find(img => img.id === 'tesla-m3')?.imageUrl,
    rating: 4.9
  },
  {
    id: 'v2',
    name: 'BMW X5',
    price: '$65,000',
    status: 'Incoming',
    type: 'Luxury SUV',
    image: PlaceHolderImages.find(img => img.id === 'bmw-x5')?.imageUrl,
    rating: 4.8
  },
  {
    id: 'v3',
    name: 'Porsche 911',
    price: '$112,000',
    status: 'Reserved',
    type: 'Sports',
    image: PlaceHolderImages.find(img => img.id === 'porsche-911')?.imageUrl,
    rating: 5.0
  },
  {
    id: 'v4',
    name: 'Hyundai Creta',
    price: '₹18,00,000',
    status: 'Sold',
    type: 'Compact SUV',
    image: PlaceHolderImages.find(img => img.id === 'audi-etron')?.imageUrl,
    rating: 4.5
  },
  {
    id: 'v5',
    name: 'Ford F-150',
    price: '$55,000',
    status: 'Available',
    type: 'Pickup',
    image: PlaceHolderImages.find(img => img.id === 'ford-f150')?.imageUrl,
    rating: 4.7
  },
  {
    id: 'v6',
    name: 'Mercedes S-Class',
    price: '$110,000',
    status: 'Available',
    type: 'Luxury sedan',
    image: PlaceHolderImages.find(img => img.id === 'mercedes-s')?.imageUrl,
    rating: 4.9
  }
];

export function VehicleGrid() {
  const { toast } = useToast();

  const addToDeal = (name: string) => {
    toast({
      title: "Vehicle Added",
      description: `${name} has been added to your active deal desk.`,
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {vehicles.map((v) => (
        <div key={v.id} className="glass-card rounded-3xl overflow-hidden group">
          <div className="relative h-64 w-full">
            <Image 
              src={v.image || "https://placehold.co/600x400"} 
              alt={v.name} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="absolute top-4 left-4">
              <Badge className={cn(
                "px-3 py-1 rounded-full text-[10px] uppercase font-bold",
                v.status === 'Available' ? "bg-green-500/20 text-green-400 border-green-500/30" :
                v.status === 'Sold' ? "bg-red-500/20 text-red-400 border-red-500/30" :
                v.status === 'Incoming' ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" :
                "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
              )}>
                {v.status}
              </Badge>
            </div>

            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] font-bold">{v.rating}</span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <Button size="sm" className="flex-1 rounded-xl bg-white text-black hover:bg-white/90">
                <Eye className="w-4 h-4 mr-2" />
                Details
              </Button>
              <Button size="icon" variant="secondary" className="rounded-xl glass border-white/10" onClick={() => addToDeal(v.name)}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-headline font-bold text-xl">{v.name}</h3>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{v.type}</span>
              </div>
              <div className="text-xl font-bold text-primary">{v.price}</div>
            </div>
            
            <div className="mt-6 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-[#0A0A0F] bg-white/10 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i+100}/32/32`} alt="user" />
                  </div>
                ))}
                <div className="w-6 h-6 rounded-full border-2 border-[#0A0A0F] bg-white/5 flex items-center justify-center text-[8px] font-bold">
                  +12
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-xs hover:bg-white/5 rounded-full">
                <Calendar className="w-3 h-3 mr-2" />
                Schedule Test Drive
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
