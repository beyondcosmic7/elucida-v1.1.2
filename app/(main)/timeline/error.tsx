"use client";

import { useEffect } from 'react';
import { TVACard } from '@/components/ui/TVACard';
import { TVAButton } from '@/components/ui/TVAButton';
import { AlertTriangle } from 'lucide-react';

export default function TimelineError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center h-full p-6">
      <TVACard className="max-w-md w-full border-tva-red shadow-[0_0_30px_rgba(255,51,51,0.2)]">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertTriangle className="w-12 h-12 text-tva-red animate-pulse" />
          <h2 className="font-sans font-bold text-xl text-tva-red uppercase">TIMELINE DESYNC DETECTED</h2>
          <p className="font-mono text-sm text-tva-text/80">
            A critical error occurred while rendering the Sacred Timeline. 
            Temporal coordinates may be corrupted.
          </p>
          <div className="bg-tva-dark/50 p-3 rounded border border-tva-red/30 w-full text-left overflow-auto">
            <code className="text-tva-red/70 text-xs font-mono">{error.message}</code>
          </div>
          <TVAButton 
            variant="danger" 
            className="w-full mt-4"
            onClick={() => reset()}
          >
            ATTEMPT RE-SYNC
          </TVAButton>
        </div>
      </TVACard>
    </div>
  );
}
