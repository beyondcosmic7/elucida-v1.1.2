"use client";

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { events } from '@/data/events';
import { TimelineNode } from './TimelineNode';
import { TimelineBranch } from './TimelineBranch';
import { useTimelineStore } from '@/store/useTimelineStore';

export function SacredTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { filters } = useTimelineStore();

  const filteredEvents = events.filter(e => {
    if (filters.severity.length > 0 && !filters.severity.includes(e.severity)) return false;
    if (filters.type.length > 0 && !filters.type.includes(e.type)) return false;
    return true;
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current || !scrollRef.current) return;

    const container = containerRef.current;
    const scrollEl = scrollRef.current;

    const totalWidth = scrollEl.scrollWidth - container.clientWidth;

    const ctx = gsap.context(() => {
      gsap.to(scrollEl, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        }
      });
    }, container);

    return () => ctx.revert();
  }, [filteredEvents]); // Re-run if filters change and width changes

  return (
    <div ref={containerRef} className="w-full h-[60vh] overflow-hidden relative border border-tva-orange/30 bg-tva-dark/50">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(200,134,10,0.05)_1px,transparent_1px)] bg-[size:100px_100%]" />
      
      <div ref={scrollRef} className="h-full flex items-center relative" style={{ width: '400vw' }}>
        {/* The Spine */}
        <div className="absolute left-0 right-0 h-1 bg-tva-amber shadow-[0_0_15px_rgba(245,166,35,0.5)]" />
        
        {/* Nodes and Branches */}
        {filteredEvents.map(event => (
          <div key={event.id}>
            <TimelineBranch event={event} />
            <TimelineNode event={event} />
          </div>
        ))}

        {/* Phase Markers */}
        {[1, 2, 3, 4, 5].map(phase => (
          <div 
            key={phase} 
            className="absolute top-4 border-l border-tva-orange/50 pl-2"
            style={{ left: `${(phase - 1) * 20}%` }}
          >
            <span className="font-sans font-bold text-6xl text-tva-orange/10 pointer-events-none select-none">
              PHASE {phase}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
