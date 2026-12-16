import Image from 'next/image';

import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PILLARS } from '@/data/catalog';

export function Standard() {
  return (
    <section id="standard" className="shell scroll-mt-24 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              eyebrow="The BEAU standard"
              title={
                <>
                  Skin that looks
                  <br />
                  like <em className="text-gold">skin.</em>
                </>
              }
              intro="We believe in radiance that comes naturally. Every formula is built around four simple ideas, and nothing that does not need to be there."
            />
          </Reveal>
          <Reveal delay={0.15} className="mt-10 hidden lg:block">
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden">
              <Image
                src="/beau/editorial/mood-06.jpeg"
                alt="BEAU skincare mood"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.name} delay={index * 0.05}>
              <li className="group grid grid-cols-[2.5rem_1fr] gap-4 py-7 sm:grid-cols-[3.5rem_1fr_1.1fr] sm:items-baseline">
                <span className="font-sans text-[0.6rem] tracking-wide text-gold-deep">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-3xl leading-none sm:text-4xl">{pillar.name}</h3>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-wide text-taupe">
                    {pillar.note}
                  </p>
                </div>
                <p className="col-span-2 text-sm leading-relaxed text-taupe opacity-100 transition-all duration-500 sm:col-span-1 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  {pillar.copy}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
