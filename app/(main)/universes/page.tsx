"use client";

import { useState } from 'react';
import { universes } from '@/data/universes';
import { TVACard } from '@/components/ui/TVACard';
import { TVABadge } from '@/components/ui/TVABadge';
import { GlitchText } from '@/components/ui/GlitchText';
import { useRouter } from 'next/navigation';

export default function UniversesPage() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const filteredUniverses = universes.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.designation.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="MULTIVERSE INDEX" intensity="low" />
        </h1>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="SEARCH DESIGNATIONS..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-tva-dark border border-tva-orange/50 text-tva-amber font-mono text-sm px-4 py-2 w-64 focus:outline-none focus:border-tva-amber focus:shadow-[0_0_10px_rgba(245,166,35,0.3)] transition-all"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-4 bg-tva-amber animate-[blink_1s_infinite]" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 content-start">
        {filteredUniverses.map(universe => (
          <TVACard 
            key={universe.id} 
            className="cursor-pointer group hover:border-tva-amber transition-colors flex flex-col h-full"
            onClick={() => router.push(`/universes/${universe.id}`)}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="font-mono text-xl text-tva-amber font-bold">{universe.designation}</span>
              <TVABadge status={universe.status} />
            </div>
            
            <h3 className="font-sans font-bold text-lg text-tva-text uppercase mb-2 group-hover:text-tva-orange transition-colors">{universe.name}</h3>
            
            <p className="font-mono text-xs text-tva-text/70 mb-4 line-clamp-3 flex-1">
              {universe.description}
            </p>
            
            <div className="mt-auto">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim">Stability</span>
                <span className="font-mono text-[10px] text-tva-amber">{universe.stability}%</span>
              </div>
              <div className="w-full h-1 bg-tva-dark border border-tva-orange/30">
                <div 
                  className={`h-full ${universe.status === 'PRUNED' ? 'bg-tva-red' : 'bg-tva-green'}`} 
                  style={{ width: `${universe.stability}%` }} 
                />
              </div>
            </div>
          </TVACard>
        ))}
        {filteredUniverses.length === 0 && (
          <div className="col-span-full text-center py-12 font-mono text-tva-text-dim">
            NO UNIVERSES FOUND MATCHING QUERY
          </div>
        )}
      </div>
    </div>
  );
}
