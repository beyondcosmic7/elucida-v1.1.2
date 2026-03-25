"use client";

import { useState } from 'react';
import { characters } from '@/data/characters';
import { VariantGrid } from '@/components/variants/VariantGrid';
import { GlitchText } from '@/components/ui/GlitchText';

export default function CharactersPage() {
  const [search, setSearch] = useState('');
  const [filterThreat, setFilterThreat] = useState<string>('ALL');

  const filteredCharacters = characters.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.alias.some(a => a.toLowerCase().includes(search.toLowerCase()));
    const matchesThreat = filterThreat === 'ALL' || c.threatLevel === filterThreat;
    return matchesSearch && matchesThreat;
  });

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="VARIANT DATABASE" intensity="low" />
        </h1>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="SEARCH FILES..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-tva-dark border border-tva-orange/50 text-tva-amber font-mono text-sm px-4 py-2 w-64 focus:outline-none focus:border-tva-amber focus:shadow-[0_0_10px_rgba(245,166,35,0.3)] transition-all"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 w-2 h-4 bg-tva-amber animate-[blink_1s_infinite]" />
          </div>
          
          <select 
            value={filterThreat}
            onChange={(e) => setFilterThreat(e.target.value)}
            className="bg-tva-dark border border-tva-orange/50 text-tva-amber font-mono text-sm px-4 py-2 focus:outline-none focus:border-tva-amber"
          >
            <option value="ALL">ALL THREATS</option>
            <option value="OMEGA">OMEGA</option>
            <option value="ALPHA">ALPHA</option>
            <option value="BETA">BETA</option>
            <option value="GAMMA">GAMMA</option>
            <option value="MINIMAL">MINIMAL</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <VariantGrid items={filteredCharacters} />
      </div>
    </div>
  );
}
