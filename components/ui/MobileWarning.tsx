"use client";

import { useState, useEffect } from 'react';
import { TVACard } from './TVACard';
import { TVAButton } from './TVAButton';
import { AlertOctagon } from 'lucide-react';

export function MobileWarning() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      if (window.innerWidth < 768) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-tva-dark/95 backdrop-blur-sm flex items-center justify-center p-6 md:hidden">
      <TVACard className="max-w-sm w-full border-tva-red shadow-[0_0_30px_rgba(255,51,51,0.2)]">
        <div className="flex flex-col items-center text-center gap-4">
          <AlertOctagon className="w-12 h-12 text-tva-red animate-pulse" />
          <h2 className="font-sans font-bold text-xl text-tva-red uppercase">INCOMPATIBLE DEVICE</h2>
          <p className="font-mono text-sm text-tva-text/80">
            TVA TemPads require a larger display interface for optimal temporal monitoring. 
            Proceeding on this device may result in UI distortion and timeline instability.
          </p>
          <TVAButton 
            variant="danger" 
            className="w-full mt-4"
            onClick={() => setShow(false)}
          >
            PROCEED ANYWAY (NOT RECOMMENDED)
          </TVAButton>
        </div>
      </TVACard>
    </div>
  );
}
