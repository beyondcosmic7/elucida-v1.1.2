"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

interface TVATerminalProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export function TVATerminal({ text, speed = 50, className, onComplete }: TVATerminalProps) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayedText('');
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <div className={cn("font-mono text-tva-amber", className)}>
      {displayedText}
      <span className="animate-[blink_1s_infinite] inline-block w-2 h-4 bg-tva-amber ml-1 align-middle" />
    </div>
  );
}
