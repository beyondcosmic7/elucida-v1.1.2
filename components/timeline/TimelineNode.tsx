"use client";

import { NexusEvent } from '@/types';
import { useTimelineStore } from '@/store/useTimelineStore';
import { cn } from '@/utils/cn';
import { TVABadge } from '../ui/TVABadge';
import { motion, AnimatePresence } from 'motion/react';

interface TimelineNodeProps {
  event: NexusEvent;
}

export function TimelineNode({ event }: TimelineNodeProps) {
  const { activeEventId, setActiveEventId } = useTimelineStore();
  const isActive = activeEventId === event.id;

  let colorClass = "bg-tva-amber shadow-[0_0_10px_rgba(245,166,35,0.5)]";
  if (event.severity === 'OMEGA' || event.severity === 'CRITICAL') {
    colorClass = "bg-tva-red shadow-[0_0_15px_rgba(192,57,43,0.8)]";
  } else if (event.type === 'SACRED') {
    colorClass = "bg-tva-green shadow-[0_0_10px_rgba(76,175,80,0.5)]";
  }

  return (
    <div 
      className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
      style={{ left: `${(event.position / 1000) * 100}%` }}
      onClick={() => setActiveEventId(isActive ? null : event.id)}
    >
      <div className={cn(
        "w-4 h-4 rounded-full border-2 border-tva-dark transition-transform duration-300 z-10",
        colorClass,
        isActive ? "scale-150" : "group-hover:scale-125"
      )} />
      
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 20, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute top-full mt-2 w-64 bg-tva-dark border border-tva-orange p-3 z-20 shadow-[0_0_20px_rgba(200,134,10,0.3)]"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-mono text-[10px] text-tva-text-dim">{event.date}</span>
              <TVABadge status={event.severity} />
            </div>
            <h4 className="font-sans font-bold text-sm text-tva-amber mb-2 uppercase">{event.title}</h4>
            <p className="font-mono text-xs text-tva-text/80 leading-relaxed">{event.description}</p>
            {event.branchCreated && (
              <div className="mt-3 pt-2 border-t border-tva-orange/20">
                <span className="font-mono text-[10px] text-tva-red">BRANCH DETECTED: {event.branchCreated}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
