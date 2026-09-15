"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ImageMarqueeProps {
  images: string[];
  speed?: number; // pixels per frame, approx
}

export function ImageMarquee({ images, speed = 1 }: ImageMarqueeProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="relative w-full overflow-hidden py-8 flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient masks for smooth fade out at edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-[#070707] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-[#070707] to-transparent z-10 pointer-events-none" />

      <div 
        className="flex gap-6 md:gap-8 w-max animate-marquee"
        style={{ animationPlayState: isHovered ? 'paused' : 'running' }}
      >
        {/* First set of images */}
        {images.map((src, idx) => (
          <div key={`img1-${idx}`} className="relative h-[200px] md:h-[300px] w-[300px] md:w-[450px] shrink-0 rounded-2xl overflow-hidden border border-zinc-800/50 group">
            <Image 
              src={src} 
              alt={`Gallery image ${idx}`} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        ))}
        {/* Second set of images for seamless loop */}
        {images.map((src, idx) => (
          <div key={`img2-${idx}`} className="relative h-[200px] md:h-[300px] w-[300px] md:w-[450px] shrink-0 rounded-2xl overflow-hidden border border-zinc-800/50 group">
            <Image 
              src={src} 
              alt={`Gallery image ${idx}`} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
}
