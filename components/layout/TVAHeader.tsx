"use client";

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function TVAHeader() {
  const { activeClassification } = useAppStore();
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 border-b border-tva-orange/30 bg-tva-dark/90 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-30 sticky top-0">
      <div className="flex items-center gap-4">
        <div className="w-2 h-2 rounded-full bg-tva-amber animate-[pulse-glow_2s_infinite]" />
        <span className="font-mono text-xs tracking-[0.3em] text-tva-amber">
          SYSTEM ONLINE
        </span>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="hidden md:flex flex-col items-end">
          <span className="font-sans text-[10px] tracking-[0.2em] text-tva-text-dim uppercase">
            Classification
          </span>
          <span className="font-sans text-xs font-bold tracking-[0.2em] text-tva-red uppercase">
            {activeClassification}
          </span>
        </div>
        
        <div className="px-4 py-1 border border-tva-orange/50 bg-tva-orange/10 rounded">
          <span className="font-mono text-sm text-tva-amber tracking-wider">
            {time || '0000-00-00 00:00:00 UTC'}
          </span>
        </div>
      </div>
    </header>
  );
}
