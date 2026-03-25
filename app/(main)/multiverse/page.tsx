"use client";

import { ReactFlowProvider } from '@xyflow/react';
import { MultiverseGraph } from '@/components/multiverse/MultiverseGraph';
import { MultiverseControls } from '@/components/multiverse/MultiverseControls';
import { GlitchText } from '@/components/ui/GlitchText';
import { useMultiverseStore } from '@/store/useMultiverseStore';
import { universes } from '@/data/universes';
import { motion, AnimatePresence } from 'motion/react';
import { TVABadge } from '@/components/ui/TVABadge';
import { TVAButton } from '@/components/ui/TVAButton';
import { useRouter } from 'next/navigation';
import React, { Component, ErrorInfo, ReactNode } from 'react';

class ErrorBoundary extends Component<{children: ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: {children: ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Multiverse Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-tva-red/20 border border-tva-red text-tva-red font-mono">
          <h2 className="text-xl font-bold mb-2">TIMELINE RUPTURE DETECTED</h2>
          <p className="text-sm">{this.state.error?.message}</p>
          <pre className="mt-4 text-xs overflow-auto max-h-40">{this.state.error?.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function MultiversePage() {
  const { selectedUniverseId, setSelectedUniverse } = useMultiverseStore();
  const router = useRouter();

  const selectedUniverse = universes.find(u => u.id === selectedUniverseId);

  return (
    <div className="flex-1 flex flex-col gap-6 relative">
      <div className="flex items-center justify-between shrink-0">
        <h1 className="text-4xl font-bold tracking-[0.2em] uppercase font-sans text-tva-amber">
          <GlitchText text="MULTIVERSE MAP" intensity="low" />
        </h1>
        <div className="px-4 py-1 border border-tva-orange bg-tva-orange/10">
          <span className="font-mono text-xs text-tva-orange tracking-widest">MACRO-SCALE VIEW</span>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[500px] flex rounded border border-tva-orange/30 relative overflow-hidden">
        <ErrorBoundary>
          <ReactFlowProvider>
            <MultiverseControls />
            <div className="flex-1 w-full relative">
              <MultiverseGraph />
            </div>
          </ReactFlowProvider>
        </ErrorBoundary>

        <AnimatePresence>
          {selectedUniverse && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-tva-dark/95 border-l border-tva-orange/50 p-6 z-20 backdrop-blur-md overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-sans font-bold text-tva-amber uppercase">{selectedUniverse.designation}</h2>
                <button 
                  onClick={() => setSelectedUniverse(null)}
                  className="text-tva-text-dim hover:text-tva-red font-mono text-xl"
                >
                  ×
                </button>
              </div>

              <div className="flex flex-col gap-6">
                <TVABadge status={selectedUniverse.status} className="self-start text-sm px-3 py-1" />
                
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Name</span>
                  <span className="font-sans font-bold text-tva-text">{selectedUniverse.name}</span>
                </div>

                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Description</span>
                  <p className="font-mono text-xs text-tva-text/80 leading-relaxed">{selectedUniverse.description}</p>
                </div>

                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-tva-text-dim block mb-1">Stability</span>
                  <div className="w-full h-2 bg-tva-dark border border-tva-orange/30 mt-1">
                    <div 
                      className="h-full bg-tva-amber" 
                      style={{ width: `${selectedUniverse.stability}%` }} 
                    />
                  </div>
                </div>

                <TVAButton 
                  className="w-full mt-4"
                  onClick={() => router.push(`/universes/${selectedUniverse.id}`)}
                >
                  INVESTIGATE
                </TVAButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
