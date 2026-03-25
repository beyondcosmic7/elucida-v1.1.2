"use client";

import { Variant } from '@/types';
import { TVACard } from '../ui/TVACard';

interface VariantTimelineProps {
  variants: Variant[];
}

export function VariantTimeline({ variants }: VariantTimelineProps) {
  if (variants.length === 0) return <div className="text-tva-text-dim font-mono text-sm">No variants recorded.</div>;

  return (
    <div className="relative pt-8 pb-4">
      <div className="absolute top-12 left-0 right-0 h-0.5 bg-tva-orange/30" />
      
      <div className="flex gap-8 overflow-x-auto pb-4 px-4 snap-x">
        {variants.map((variant, i) => (
          <div key={variant.id} className="relative flex flex-col items-center shrink-0 w-48 snap-center">
            <div className="w-3 h-3 rounded-full bg-tva-amber mb-4 z-10 shadow-[0_0_10px_rgba(245,166,35,0.5)]" />
            <TVACard className="w-full p-3 text-center">
              <span className="font-mono text-[10px] text-tva-text-dim block mb-1">{variant.tvaFileNumber}</span>
              <h4 className="font-sans font-bold text-sm text-tva-amber uppercase">{variant.variantDesignation}</h4>
              <span className="font-mono text-xs text-tva-red mt-2 block">{variant.status}</span>
            </TVACard>
          </div>
        ))}
      </div>
    </div>
  );
}
