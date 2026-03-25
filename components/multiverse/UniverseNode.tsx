"use client";

import { Handle, Position } from '@xyflow/react';
import { Universe } from '@/types';
import { TVABadge } from '../ui/TVABadge';
import { cn } from '@/utils/cn';

interface UniverseNodeProps {
  data: Universe & { viewMode?: 'standard' | 'yggdrasil' | 'yggdrasil-root' };
}

export function UniverseNode({ data }: UniverseNodeProps) {
  const isPruned = data.status === 'PRUNED';
  const isYggdrasil = data.viewMode === 'yggdrasil';
  const isRoot = data.viewMode === 'yggdrasil-root';

  if (isRoot) {
    return (
      <div className="flex flex-col items-center justify-center relative">
        <div 
          className="w-24 h-24 rounded-full bg-green-900 border-2 border-green-500 flex items-center justify-center z-10 animate-pulse-green"
        >
          <span className="font-sans font-bold text-green-400 text-xl tracking-widest">LOKI</span>
        </div>
        <Handle type="source" position={Position.Top} className="opacity-0" />
      </div>
    );
  }

  if (isYggdrasil) {
    // Generate a stable pseudo-random duration based on the ID length/chars
    const stableRandom = ((data?.id || '').length * 7 % 10) / 10;
    const animationDelay = `${stableRandom * 2}s`;

    return (
      <div className="relative group cursor-pointer">
        <Handle type="target" position={Position.Bottom} className="opacity-0" />
        <div 
          style={{ animationDelay }}
          className={cn(
            "w-6 h-6 rounded-full border-2 z-10",
            isPruned ? "bg-red-900 border-red-500 animate-pulse-red" : "bg-green-900 border-green-400 animate-pulse-green-small"
          )}
        />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className={cn(
            "px-2 py-1 rounded text-[10px] font-mono border backdrop-blur-md",
            isPruned ? "bg-red-950/80 text-red-400 border-red-500/50" : "bg-green-950/80 text-green-400 border-green-500/50"
          )}>
            {data.designation}
          </div>
        </div>
        <Handle type="source" position={Position.Top} className="opacity-0" />
      </div>
    );
  }

  return (
    <div className={cn(
      "w-48 border border-tva-orange bg-tva-dark p-3 relative transition-all duration-300",
      isPruned && "border-tva-red/50 bg-tva-red/10 opacity-70 border-dashed"
    )}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-tva-orange border-none" />
      
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <span className="font-mono text-[10px] text-tva-text-dim">{data.designation}</span>
          <TVABadge status={data.status} />
        </div>
        
        <h4 className="font-sans font-bold text-sm text-tva-amber uppercase">{data.name}</h4>
        
        <div className="mt-2">
          <div className="flex justify-between mb-1">
            <span className="text-[8px] tracking-[0.2em] uppercase text-tva-text-dim">Stability</span>
            <span className="font-mono text-[8px] text-tva-amber">{data.stability}%</span>
          </div>
          <div className="w-full h-1 bg-tva-dark border border-tva-orange/30">
            <div 
              className={cn("h-full", isPruned ? "bg-tva-red" : "bg-tva-green")} 
              style={{ width: `${data.stability}%` }} 
            />
          </div>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-tva-orange border-none" />
    </div>
  );
}
