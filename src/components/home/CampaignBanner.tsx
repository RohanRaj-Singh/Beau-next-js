'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, type ReactNode } from 'react';

import { ArrowRight, ArrowUpRight } from '@/components/ui/Icons';
import type { BeauProduct } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CampaignBannerProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: ReactNode;
  copy: string;
  href: string;
  cta: string;
  product?: BeauProduct;
  reverse?: boolean;
  className?: string;
}

/**
 * Editorial campaign panel: copy on a warm ground, a large image with
 * parallax, and an optional product bottle overlapping the frame.
 */
export function CampaignBanner({
  image,
  imageAlt,
  eyebrow,
  title,
  copy,
  href,
  cta,
  product,
  reverse = false,
  className,
}: CampaignBannerProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section
      ref={ref}
      className={cn('overflow-hidden border-y border-espresso/10 bg-cream/50', className)}
    >
      <div className="grid lg:grid-cols-2">
        <div
          className={cn(
            'flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 lg:py-24',
            reverse && 'lg:order-2',
          )}
        >
          <p className="eyebrow text-gold-deep">{eyebrow}</p>
          <h2 className="mt-4 max-w-md text-display-md text-balance">{title}</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-taupe">{copy}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={href} className="btn-solid group">
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/about" className="btn-ghost">
              Our story <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden lg:min-h-[34rem]">
          <motion.div
            style={reduce ? undefined : { y }}
            className="absolute -top-[8%] h-[116%] w-full"
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent"
            aria-hidden
          />

          <p className="absolute bottom-5 left-5 bg-bone/90 px-4 py-2.5 text-[0.55rem] uppercase tracking-luxe text-taupe">
            The BEAU campaign · 2026
          </p>

          {product && (
            <div className="absolute -left-8 bottom-8 hidden w-24 bg-bone/95 p-2 shadow-xl lg:block">
              <div className="relative aspect-[4/5] overflow-hidden bg-champagne/40">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 truncate text-center text-[0.5rem] uppercase tracking-wide text-taupe">
                {product.name}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
