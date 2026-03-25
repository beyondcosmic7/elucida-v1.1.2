"use client";

import { useReactFlow } from '@xyflow/react';
import { useMultiverseStore } from '@/store/useMultiverseStore';
import { TVAButton } from '../ui/TVAButton';

export function MultiverseControls() {
  const { fitView } = useReactFlow();
  const { showPruned, toggleShowPruned, viewMode, setViewMode } = useMultiverseStore();

  return (
    <div className="absolute top-4 left-4 z-10 flex gap-2">
      <TVAButton 
        variant="secondary" 
        onClick={() => setViewMode(viewMode === 'standard' ? 'yggdrasil' : 'standard')} 
        className="text-xs px-3 py-1"
      >
        {viewMode === 'standard' ? 'YGGDRASIL MODE' : 'STANDARD MODE'}
      </TVAButton>
      <TVAButton variant="secondary" onClick={() => toggleShowPruned()} className="text-xs px-3 py-1">
        {showPruned ? 'HIDE PRUNED' : 'SHOW PRUNED'}
      </TVAButton>
      <TVAButton variant="secondary" onClick={() => fitView({ duration: 800 })} className="text-xs px-3 py-1">
        RESET VIEW
      </TVAButton>
    </div>
  );
}
