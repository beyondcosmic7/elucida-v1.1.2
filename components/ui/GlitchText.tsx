"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/utils/cn';

interface GlitchTextProps {
  text: string;
  intensity?: 'low' | 'medium' | 'high';
  loop?: boolean;
  className?: string;
}

export function GlitchText({ text, intensity = 'medium', loop = false, className }: GlitchTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const el = textRef.current;
    const tl = gsap.timeline({ repeat: loop ? -1 : 0, repeatDelay: loop ? 5 : 0 });

    const skewAmount = intensity === 'high' ? 30 : intensity === 'medium' ? 15 : 5;

    tl.to(el, { skewX: skewAmount, duration: 0.1, ease: "power4.inOut" })
      .to(el, { skewX: -skewAmount, duration: 0.1 })
      .to(el, { skewX: 0, duration: 0.1 })
      .to(el, { x: -5, duration: 0.05 }, "-=0.2")
      .to(el, { x: 5, duration: 0.05 })
      .to(el, { x: 0, duration: 0.05 });

    const hoverHandler = () => {
      gsap.to(el, {
        skewX: (Math.random() - 0.5) * skewAmount * 2,
        x: (Math.random() - 0.5) * 10,
        duration: 0.1,
        yoyo: true,
        repeat: 3,
        onComplete: () => { gsap.to(el, { skewX: 0, x: 0, duration: 0.1 }); }
      });
    };

    el.addEventListener('mouseenter', hoverHandler);

    return () => {
      tl.kill();
      el.removeEventListener('mouseenter', hoverHandler);
    };
  }, [intensity, loop]);

  return (
    <div ref={textRef} className={cn("inline-block relative", className)} data-text={text}>
      {text}
    </div>
  );
}
