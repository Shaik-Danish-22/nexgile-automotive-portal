"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ExpandingGallery() {
  const [activeId, setActiveId] = useState<string | null>(
    PlaceHolderImages && PlaceHolderImages.length > 0 ? PlaceHolderImages[0].id : null
  );

  if (!PlaceHolderImages || PlaceHolderImages.length === 0) {
    return (
      <div className="h-[600px] w-full flex items-center justify-center glass-card rounded-3xl">
        <p className="text-muted-foreground">Gallery experience currently unavailable.</p>
      </div>
    );
  }

  const galleryItems = PlaceHolderImages.slice(0, 4).map((item, idx) => ({
    ...item,
    title: ["Modern Showroom", "Precision Service", "Digital Retail", "Concierge Delivery"][idx] || "NexGile Experience",
    tag: ["Experience", "Reliability", "Technology", "Luxury"][idx] || "Premium"
  }));

  return (
    <div className="flex flex-col md:flex-row gap-4 h-[600px] w-full">
      {galleryItems.map((item) => (
        <div
          key={item.id}
          className={cn(
            "relative overflow-hidden rounded-3xl transition-all duration-700 cursor-pointer group h-full",
            activeId === item.id ? "flex-[4]" : "flex-1 opacity-50 hover:opacity-100"
          )}
          onClick={() => setActiveId(item.id)}
        >
          <Image
            src={item.imageUrl}
            alt={item.description}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            data-ai-hint={item.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          
          <div className={cn(
            "absolute bottom-0 left-0 p-8 transition-all duration-500",
            activeId === item.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-[10px] uppercase font-bold tracking-widest border border-accent/20">
              {item.tag}
            </span>
            <h3 className="text-3xl font-headline font-bold mt-2 text-white">{item.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-md line-clamp-2">
              Discover the next generation of {item.title.toLowerCase()} optimized for performance and transparency.
            </p>
          </div>

          <div className={cn(
            "absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-500 rotate-90 md:rotate-0",
            activeId === item.id ? "opacity-0" : "opacity-100"
          )}>
            <span className="text-white font-headline font-bold text-xl uppercase tracking-[0.2em] whitespace-nowrap">
              {item.title}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
