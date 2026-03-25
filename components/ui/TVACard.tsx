import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/cn';

interface TVACardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  badge?: React.ReactNode;
}

export const TVACard = forwardRef<HTMLDivElement, TVACardProps>(
  ({ className, title, badge, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex flex-col border border-tva-orange bg-gradient-to-br from-tva-dark to-tva-brown",
          "transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_20px_var(--color-tva-glow)]",
          "[clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)]",
          className
        )}
        {...props}
      >
        {(title || badge) && (
          <div className="flex items-center justify-between px-4 py-2 bg-tva-orange/20 border-b border-tva-orange">
            {title && <h3 className="text-sm font-sans font-bold tracking-[0.15em] text-tva-amber uppercase m-0">{title}</h3>}
            {badge && <div>{badge}</div>}
          </div>
        )}
        <div className="p-4 flex-1">
          {children}
        </div>
      </div>
    );
  }
);
TVACard.displayName = 'TVACard';
