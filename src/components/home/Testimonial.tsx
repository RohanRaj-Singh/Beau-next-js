import Image from 'next/image';

import { Quote, Star } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';

export function Testimonial() {
  return (
    <section className="relative overflow-hidden border-y border-espresso/10 bg-cream py-20 lg:py-28">
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[26vw] leading-none text-espresso/[0.035]"
        aria-hidden
      >
        BEAU
      </span>
      <div className="shell relative flex flex-col items-center text-center">
        <Reveal>
          <Quote className="mx-auto h-7 w-7 text-gold" />
        </Reveal>
        <Reveal delay={0.08}>
          <blockquote className="mx-auto mt-8 max-w-3xl font-display text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-5xl">
            “I&apos;ve been so pleased with your brand. The product looks so durable. I think it
            will stay with me for years.”
          </blockquote>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-col items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full bg-champagne">
              <Image
                src="/beau/editorial/avatar.png"
                alt="Amna Munir"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="flex gap-1 text-gold" aria-label="Five stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-3 w-3" />
              ))}
            </div>
            <p className="text-[0.65rem] uppercase tracking-wide text-taupe">
              Amna Munir · Verified customer
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
