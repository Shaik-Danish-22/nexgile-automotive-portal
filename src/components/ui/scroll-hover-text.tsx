"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface ScrollHoverTextProps {
  text: string;
  className?: string;
}

export function ScrollHoverText({ text, className }: ScrollHoverTextProps) {
  const words = text.split(" ");

  return (
    <h2 className={cn("flex flex-wrap gap-x-4 gap-y-2 overflow-hidden", className)}>
      {words.map((word, i) => (
        <span 
          key={i} 
          className="relative inline-block transition-all duration-700 hover:text-accent cursor-default group"
        >
          <span className="relative z-10">{word}</span>
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-500 group-hover:w-full" />
        </span>
      ))}
    </h2>
  );
}