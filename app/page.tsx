"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { TVALoader } from '@/components/ui/TVALoader';
import { TVATerminal } from '@/components/ui/TVATerminal';
import { TVAButton } from '@/components/ui/TVAButton';
import { CRTOverlay } from '@/components/ui/CRTOverlay';

export default function Landing() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 2000); // After loader
    const timer2 = setTimeout(() => setShowSkip(true), 1000); // Show skip button
    const timer3 = setTimeout(() => router.push('/dashboard'), 6000); // Auto redirect

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [router]);

  return (
    <div className="relative h-screen w-full bg-tva-dark flex flex-col items-center justify-center overflow-hidden">
      <CRTOverlay />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,134,10,0.1)_0%,transparent_60%)] pointer-events-none" />

      <AnimatePresence>
        {showSkip && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute top-8 right-8 z-50"
          >
            <TVAButton onClick={() => router.push('/dashboard')}>
              SKIP INTRO
            </TVAButton>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="z-10 flex flex-col items-center gap-8 max-w-2xl w-full px-6">
        {step === 0 && <TVALoader />}
        
        {step >= 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <TVATerminal 
              text="TIME VARIANCE AUTHORITY // INITIALIZING...&#10;GREETINGS. I AM MISS MINUTES.&#10;WELCOME TO THE SACRED TIMELINE DATABASE." 
              speed={40}
              className="text-xl md:text-2xl leading-relaxed whitespace-pre-wrap text-center"
            />
          </motion.div>
        )}

        {step >= 1 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="mt-8"
          >
            {/* Placeholder for Miss Minutes SVG */}
            <div className="w-32 h-32 rounded-full bg-tva-orange/20 border-4 border-tva-orange flex items-center justify-center shadow-[0_0_30px_rgba(200,134,10,0.4)]">
              <span className="font-sans font-bold text-tva-orange text-4xl">MM</span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
