import { cn } from '@/utils/cn';

interface TVABadgeProps {
  status: string;
  className?: string;
}

export function TVABadge({ status, className }: TVABadgeProps) {
  let colorClass = "border-tva-amber text-tva-amber";
  
  if (["SACRED", "ACTIVE", "MINIMAL"].includes(status)) {
    colorClass = "border-tva-green text-tva-green";
  } else if (["PRUNED", "VARIANT", "OMEGA", "CRITICAL"].includes(status)) {
    colorClass = "border-tva-red text-tva-red";
  } else if (["BRANCHED", "HIGH", "ALPHA"].includes(status)) {
    colorClass = "border-tva-orange text-tva-orange";
  }

  return (
    <span className={cn(
      "inline-block px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest uppercase border bg-tva-dark/50",
      colorClass,
      className
    )}>
      {status}
    </span>
  );
}
