'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

import { ArrowRight, Quote } from '@/components/ui/Icons';

export function EditorialBand() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section className="border-y border-espresso/10 bg-espresso text-cream">
      <div ref={ref} className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] overflow-hidden lg:min-h-[38rem]">
          <motion.div
            style={reduce ? undefined : { y }}
            className="absolute -top-[8%] h-[116%] w-full"
          >
            <Image
              src="/beau/editorial/editorial-hero.jpg"
              alt="BEAU editorial still life"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-espresso/20" aria-hidden />
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
          <Quote className="h-8 w-8 text-gold" />
          <blockquote className="mt-8 font-display text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[2.8rem]">
            “This skincare line is a game-changer, providing remarkable results that elevate
            beauty routines. Our editors are obsessed.”
          </blockquote>
          <p className="mt-8 text-[0.6rem] uppercase tracking-luxe text-gold">Vogue</p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-wide text-cream/40">
            As featured on beau.pk
          </p>
          <Link href="/shop" className="btn-ghost mt-10 text-cream hover:text-gold">
            Shop the edit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
