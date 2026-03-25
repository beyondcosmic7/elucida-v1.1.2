"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function TVALoader() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const blocks = containerRef.current.querySelectorAll('.tva-block');
    
    gsap.fromTo(blocks, 
      { opacity: 0, scale: 0.8 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.1, 
        stagger: 0.05,
        ease: "steps(1)",
      }
    );
  }, []);

  return (
    <div ref={containerRef} className="flex flex-wrap gap-1 max-w-md">
      {Array.from({ length: 100 }).map((_, i) => (
        <div key={i} className="tva-block w-4 h-4 bg-tva-orange/80" />
      ))}
    </div>
  );
}
