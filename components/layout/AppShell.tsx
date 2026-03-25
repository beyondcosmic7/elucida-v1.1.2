"use client";

import { CRTOverlay } from '../ui/CRTOverlay';
import { TVASidebar } from './TVASidebar';
import { TVAHeader } from './TVAHeader';
import { TVAFooter } from './TVAFooter';
import { PageTransition } from '../ui/PageTransition';
import { NexusAlert } from '../ui/NexusAlert';
import { MobileWarning } from '../ui/MobileWarning';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-tva-dark text-tva-text font-mono relative">
      <CRTOverlay />
      <NexusAlert />
      <MobileWarning />
      
      <TVASidebar />
      <div className="flex-1 flex flex-col min-w-0 relative z-10 transition-all duration-300">
        <TVAHeader />
        <main className="flex-1 flex flex-col overflow-auto relative p-6">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <TVAFooter />
      </div>
    </div>
  );
}
