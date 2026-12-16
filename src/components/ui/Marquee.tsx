import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
}

/** CSS-only infinite marquee. The duplicated track is hidden from assistive tech. */
export function Marquee({ children, className, reverse, duration = 38 }: MarqueeProps) {
  return (
    <div className={cn('overflow-hidden', className)} aria-hidden>
      <div
        className="flex w-max animate-marquee items-center"
        style={{
          animationDirection: reverse ? 'reverse' : 'normal',
          animationDuration: `${duration}s`,
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  );
}
