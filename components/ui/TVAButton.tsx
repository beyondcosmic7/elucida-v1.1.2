import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface TVAButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export const TVAButton = forwardRef<HTMLButtonElement, TVAButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative px-6 py-2 font-sans font-bold tracking-[0.2em] uppercase transition-all duration-200",
          "border border-tva-orange bg-tva-dark/80 text-tva-amber",
          "hover:bg-tva-orange hover:text-tva-dark hover:shadow-[0_0_15px_rgba(200,134,10,0.6)]",
          "active:scale-95",
          variant === 'danger' && "border-tva-red text-tva-red hover:bg-tva-red hover:text-tva-dark hover:shadow-[0_0_15px_rgba(192,57,43,0.6)]",
          className
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <div className="absolute inset-0 bg-tva-orange opacity-0 hover:opacity-10 transition-opacity" />
      </button>
    );
  }
);
TVAButton.displayName = 'TVAButton';
