"use client";

import { useTimelineStore } from '@/store/useTimelineStore';
import { TVACard } from '../ui/TVACard';

export function TimelineFilters() {
  const { filters, setFilter, resetFilters } = useTimelineStore();

  const severities = ["LOW", "MEDIUM", "HIGH", "CRITICAL", "OMEGA"];
  const types = ["NEXUS_EVENT", "INCURSION", "SACRED", "PRUNED", "CATALYST"];

  const toggleFilter = (key: 'severity' | 'type', value: string) => {
    const current = filters[key];
    if (current.includes(value)) {
      setFilter(key, current.filter(v => v !== value));
    } else {
      setFilter(key, [...current, value]);
    }
  };

  return (
    <TVACard title="TIMELINE FILTERS" className="w-64 shrink-0 h-full overflow-y-auto">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-tva-text-dim uppercase">SEVERITY</span>
          {severities.map(sev => (
            <label key={sev} className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.severity.includes(sev)}
                onChange={() => toggleFilter('severity', sev)}
                className="appearance-none w-4 h-4 border border-tva-orange/50 bg-tva-dark checked:bg-tva-amber checked:border-tva-amber transition-colors"
              />
              <span className="font-mono text-xs text-tva-text group-hover:text-tva-amber transition-colors">{sev}</span>
            </label>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-tva-text-dim uppercase">EVENT TYPE</span>
          {types.map(type => (
            <label key={type} className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={filters.type.includes(type)}
                onChange={() => toggleFilter('type', type)}
                className="appearance-none w-4 h-4 border border-tva-orange/50 bg-tva-dark checked:bg-tva-amber checked:border-tva-amber transition-colors"
              />
              <span className="font-mono text-xs text-tva-text group-hover:text-tva-amber transition-colors">{type.replace('_', ' ')}</span>
            </label>
          ))}
        </div>

        <button 
          onClick={resetFilters}
          className="mt-4 text-[10px] font-sans font-bold tracking-[0.2em] text-tva-red hover:text-tva-orange transition-colors uppercase text-left"
        >
          [ RESET FILTERS ]
        </button>
      </div>
    </TVACard>
  );
}
