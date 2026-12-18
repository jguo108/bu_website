"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageMarqueeProps {
  images: string[];
}

export function ImageMarquee({ images }: ImageMarqueeProps) {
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
        className="flex gap-6 pr-6 md:gap-8 md:pr-8 w-max animate-marquee"
        style={{ animationDuration: images.length * 4 + 's', animationPlayState: isHovered ? 'paused' : 'running' }}
      >
        {[0,1].map(copy => images.map((src, idx) => (
          <div key={copy+"-"+src} aria-hidden={copy === 1} className="relative h-[200px] md:h-[300px] w-[300px] md:w-[450px] shrink-0 rounded-2xl overflow-hidden border border-zinc-800/50 group">
            <Image src={src} alt={copy ? "" : `Gallery image ${idx+1}`} fill
              style={src === "/images/manual/2-1.jpg" ? { objectPosition: "50% 18%" } : undefined}
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
        )))}
      </div>
    </div>
  );
}
