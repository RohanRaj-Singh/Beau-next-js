import { Star } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

interface StarsProps {
  rating: number;
  size?: number;
  className?: string;
}

/** Star rating with fractional golden fill; exposes a single accessible label. */
export function Stars({ rating, size = 14, className }: StarsProps) {
  const clamped = Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 0;

  return (
    <span
      role="img"
      aria-label={`Rated ${clamped.toFixed(1)} out of 5`}
      className={cn('inline-flex shrink-0 items-center gap-0.5', className)}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.max(0, Math.min(1, clamped - index));
        return (
          <span
            key={index}
            aria-hidden
            className="relative inline-block shrink-0"
            style={{ width: size, height: size }}
          >
            <Star className="absolute inset-0 h-full w-full text-espresso/15" />
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star className="block text-gold" style={{ width: size, height: size }} />
            </span>
          </span>
        );
      })}
    </span>
  );
}
