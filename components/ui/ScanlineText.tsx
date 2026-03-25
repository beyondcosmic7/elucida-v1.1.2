"use client";

import { cn } from '@/utils/cn';

interface ScanlineTextProps {
  children: React.ReactNode;
  className?: string;
}

export function ScanlineText({ children, className }: ScanlineTextProps) {
  return (
    <div className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      <span 
        className="absolute inset-0 z-20 pointer-events-none opacity-50 mix-blend-overlay"
        style={{
          background: 'linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.25) 51%)',
          backgroundSize: '100% 4px',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
