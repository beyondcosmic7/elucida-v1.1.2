"use client";

import { useState } from 'react';
import { events } from '@/data/events';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { GlitchText } from '@/components/ui/GlitchText';
import { useRouter } from 'next/navigation';

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="NEXUS EVENTS" intensity="low" />
        </h1>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="SEARCH INCIDENTS..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-tva-dark border border-tva-orange/50 text-tva-amber font-mono text-sm px-4 py-2 w-64 focus:outline-none focus:border-tva-amber focus:shadow-[0_0_10px_rgba(245,166,35,0.3)] transition-all"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-4 bg-tva-amber animate-[blink_1s_infinite]" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-1 lg:grid-cols-2 gap-6 content-start">
        {filteredEvents.map(event => (
          <TVACard 
            key={event.id} 
            className="cursor-pointer group hover:border-tva-amber transition-colors"
            onClick={() => router.push(`/events/${event.id}`)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-tva-text-dim tracking-widest">{event.date}</span>
                <h3 className="font-sans font-bold text-xl text-tva-amber uppercase group-hover:text-tva-orange transition-colors">{event.title}</h3>
              </div>
              <TVABadge status={event.severity} />
            </div>
            
            <p className="font-mono text-sm text-tva-text/80 mb-4 line-clamp-2">
              {event.description}
            </p>
            
            <div className="flex justify-between items-end border-t border-tva-orange/20 pt-3">
              <div className="flex flex-col">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Universe</span>
                <span className="font-mono text-xs text-tva-text">{event.universeId}</span>
              </div>
              <span className="font-mono text-[10px] text-tva-orange opacity-0 group-hover:opacity-100 transition-opacity animate-pulse">
                VIEW INCIDENT REPORT
              </span>
            </div>
          </TVACard>
        ))}
        {filteredEvents.length === 0 && (
          <div className="col-span-full text-center py-12 font-mono text-tva-text-dim">
            NO INCIDENTS FOUND MATCHING QUERY
          </div>
        )}
      </div>
    </div>
  );
}
