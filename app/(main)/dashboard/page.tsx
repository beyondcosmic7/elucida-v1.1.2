"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { GlitchText } from '@/components/ui/GlitchText';
import { universes } from '@/data/universes';
import { characters } from '@/data/characters';
import { events } from '@/data/events';
import { variants } from '@/data/variants';

export default function Dashboard() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;
    const counters = statsRef.current.querySelectorAll('.counter-val');
    
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target') || '0', 10);
      gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out"
      });
    });
  }, []);

  const recentEvents = events.slice(0, 5);
  const activeBranches = universes.filter(u => u.status === 'BRANCHED').length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="COMMAND CENTER" intensity="low" />
        </h1>
      </div>

      <div className="w-full bg-tva-green/20 border border-tva-green p-3 flex items-center justify-center">
        <span className="font-sans font-bold tracking-[0.2em] text-tva-green uppercase">
          SACRED TIMELINE STATUS: STABLE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Col 1: TVA Status Panel */}
        <div className="flex flex-col gap-6">
          <TVACard title="SYSTEM STATUS">
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs tracking-[0.3em] uppercase text-tva-text-dim">Stability Index</span>
                  <span className="font-mono text-tva-amber">98.5%</span>
                </div>
                <div className="w-full h-2 bg-tva-dark border border-tva-orange/30">
                  <div className="h-full bg-tva-green w-[98.5%]" />
                </div>
              </div>
              <div className="flex justify-between items-center border-b border-tva-orange/20 pb-2">
                <span className="text-xs tracking-[0.3em] uppercase text-tva-text-dim">Active Branches</span>
                <span className="font-mono text-tva-orange text-xl">{activeBranches}</span>
              </div>
              <div className="flex justify-between items-center border-b border-tva-orange/20 pb-2">
                <span className="text-xs tracking-[0.3em] uppercase text-tva-text-dim">Nexus Alerts</span>
                <span className="font-mono text-tva-red text-xl">0</span>
              </div>
            </div>
          </TVACard>
        </div>

        {/* Col 2: Recent Nexus Events */}
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-sans font-bold tracking-[0.15em] text-tva-amber uppercase">RECENT NEXUS EVENTS</h2>
          {recentEvents.map(event => (
            <TVACard key={event.id} className="p-3" badge={<TVABadge status={event.severity} />}>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-tva-text-dim">{event.tvaReportNumber}</span>
                <span className="font-sans font-bold text-tva-text">{event.title}</span>
                <span className="font-mono text-xs text-tva-orange mt-1">{event.date}</span>
              </div>
            </TVACard>
          ))}
        </div>

        {/* Col 3: Quick Stats */}
        <div className="flex flex-col gap-6" ref={statsRef}>
          <TVACard title="DATABASE METRICS">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col p-3 bg-tva-dark/50 border border-tva-orange/20">
                <span className="text-[10px] tracking-[0.3em] uppercase text-tva-text-dim mb-1">Universes</span>
                <span className="counter-val font-mono text-3xl text-tva-amber" data-target={universes.length}>0</span>
              </div>
              <div className="flex flex-col p-3 bg-tva-dark/50 border border-tva-orange/20">
                <span className="text-[10px] tracking-[0.3em] uppercase text-tva-text-dim mb-1">Characters</span>
                <span className="counter-val font-mono text-3xl text-tva-amber" data-target={characters.length}>0</span>
              </div>
              <div className="flex flex-col p-3 bg-tva-dark/50 border border-tva-orange/20">
                <span className="text-[10px] tracking-[0.3em] uppercase text-tva-text-dim mb-1">Variants</span>
                <span className="counter-val font-mono text-3xl text-tva-amber" data-target={variants.length}>0</span>
              </div>
              <div className="flex flex-col p-3 bg-tva-dark/50 border border-tva-orange/20">
                <span className="text-[10px] tracking-[0.3em] uppercase text-tva-text-dim mb-1">Events</span>
                <span className="counter-val font-mono text-3xl text-tva-amber" data-target={events.length}>0</span>
              </div>
            </div>
          </TVACard>
        </div>
      </div>
    </div>
  );
}
