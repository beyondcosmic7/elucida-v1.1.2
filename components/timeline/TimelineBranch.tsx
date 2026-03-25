"use client";

import { NexusEvent } from '@/types';
import { cn } from '@/utils/cn';

interface TimelineBranchProps {
  event: NexusEvent;
}

export function TimelineBranch({ event }: TimelineBranchProps) {
  if (!event.branchCreated) return null;

  return (
    <div 
      className="absolute top-1/2 left-0 w-px h-32 bg-tva-red origin-top"
      style={{ 
        left: `calc(${(event.position / 1000) * 100}% + 7px)`, // Center with node
        boxShadow: '0 0 10px rgba(192,57,43,0.5)'
      }}
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-tva-red" />
      <div className="absolute top-full left-2 mt-1 whitespace-nowrap">
        <span className="font-mono text-[10px] text-tva-red">{event.branchCreated}</span>
      </div>
    </div>
  );
}
