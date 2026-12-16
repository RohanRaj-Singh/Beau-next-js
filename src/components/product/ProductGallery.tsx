'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';

import { EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: string[];
  name: string;
  badge?: string;
}

export function ProductGallery({ images, name, badge }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 sm:flex-col">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                'relative h-20 w-16 shrink-0 overflow-hidden border transition-colors sm:h-24 sm:w-20',
                active === index ? 'border-espresso' : 'border-transparent hover:border-espresso/30',
              )}
              aria-label={`View ${name} image ${index + 1}`}
              aria-pressed={active === index}
            >
              <Image src={image} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="product-frame relative aspect-[4/5] flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[active]}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Image
              src={images[active]}
              alt={`${name}${images.length > 1 ? `, view ${active + 1}` : ''}`}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {badge && (
          <span className="absolute left-4 top-4 bg-cream/95 px-3 py-1.5 text-[0.55rem] font-medium uppercase tracking-wide">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}

