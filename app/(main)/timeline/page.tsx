"use client";

import { TimelineFilters } from '@/components/timeline/TimelineFilters';
import { SacredTimeline } from '@/components/timeline/SacredTimeline';
import { GlitchText } from '@/components/ui/GlitchText';

export default function TimelinePage() {
  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between shrink-0">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="SACRED TIMELINE" intensity="low" />
        </h1>
        <div className="px-4 py-1 border border-tva-green bg-tva-green/10">
          <span className="font-mono text-xs text-tva-green tracking-widest">MONITORING ACTIVE</span>
        </div>
      </div>

      <div className="flex flex-1 gap-6 min-h-0">
        <TimelineFilters />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 rounded border border-tva-orange/30 bg-tva-dark/50 relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10">
              <span className="font-mono text-xs text-tva-text-dim tracking-widest uppercase">
                SCROLL TO NAVIGATE TIME
              </span>
            </div>
            <div className="h-full flex items-center">
              <SacredTimeline />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
