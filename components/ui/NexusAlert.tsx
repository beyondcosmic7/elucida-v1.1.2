"use client";

import { useAppStore } from '@/store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';

export function NexusAlert() {
  const { nexusAlerts, dismissAlert } = useAppStore();
  const currentAlert = nexusAlerts[0];

  // Auto-dismiss after 5 seconds for demo purposes
  useEffect(() => {
    if (currentAlert) {
      const timer = setTimeout(() => {
        dismissAlert(currentAlert.id);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentAlert, dismissAlert]);

  return (
    <AnimatePresence>
      {currentAlert && (
        <motion.div
          key={currentAlert.id}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="bg-tva-red/20 border-2 border-tva-red backdrop-blur-md px-6 py-3 flex items-center gap-4 shadow-[0_0_20px_rgba(255,51,51,0.5)] animate-pulse-glow">
            <AlertTriangle className="text-tva-red w-6 h-6 animate-[blink_1s_infinite]" />
            <div className="flex flex-col">
              <span className="font-sans font-bold text-tva-red uppercase tracking-widest text-lg leading-none">NEXUS EVENT DETECTED</span>
              <span className="font-mono text-[10px] text-tva-red/80">{currentAlert.message}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
