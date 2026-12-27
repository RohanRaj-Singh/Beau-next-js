import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Newsletter } from '@/components/home/Newsletter';
import { ArrowUpRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { getJournalEntries } from '@/lib/journal';

export const metadata: Metadata = {
  title: 'The journal',
  description: 'Notes on ritual, ingredients and the BEAU approach to skin minimalism.',
};

export default async function JournalPage() {
  const entries = await getJournalEntries();
  const [featured, ...rest] = entries;

  return (
    <>
      <header className="shell pb-12 pt-12 lg:pb-16 lg:pt-16">
        <p className="eyebrow">The journal</p>
        <h1 className="mt-4 text-display-lg">
          What&apos;s in. What&apos;s up.
          <br />
          What we&apos;re <em className="text-gold">into.</em>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe sm:text-base">
          Slower notes on skin, ingredients and the small rituals worth keeping.
        </p>
      </header>

      <section className="shell pb-20 lg:pb-28">
        {featured && (
          <Reveal>
            <article className="group border-t border-espresso/10 pt-8">
              <Link
                href={`/journal/${featured.slug}`}
                className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14"
              >
                <div className="product-frame aspect-[4/3] overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.03]"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 text-[0.55rem] uppercase tracking-wide text-taupe">
                    <span className="text-gold-deep">{featured.category}</span>
                    <span className="h-px w-4 bg-espresso/20" aria-hidden />
                    <span>{featured.readTime}</span>
                    <span className="h-px w-4 bg-espresso/20" aria-hidden />
                    <span>{featured.date}</span>
                  </div>
                  <h2 className="mt-4 text-display-sm sm:text-display-md">{featured.title}</h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe">
                    {featured.excerpt}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-wide">
                    Continue reading <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </article>
          </Reveal>
        )}

        <div className="mt-16 grid gap-12 border-t border-espresso/10 pt-12 sm:grid-cols-2 lg:mt-24 lg:gap-10">
          {rest.map((entry, index) => (
            <Reveal key={entry.slug} delay={index * 0.06}>
              <article className="group">
                <Link href={`/journal/${entry.slug}`} className="block">
                  <div className="product-frame aspect-[16/10] overflow-hidden">
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3 text-[0.55rem] uppercase tracking-wide text-taupe">
                    <span className="text-gold-deep">{entry.category}</span>
                    <span className="h-px w-4 bg-espresso/20" aria-hidden />
                    <span>{entry.readTime}</span>
                    <span className="h-px w-4 bg-espresso/20" aria-hidden />
                    <span>{entry.date}</span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl leading-snug">{entry.title}</h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-taupe">
                    {entry.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-wide text-espresso">
                    Read the story
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-center bg-champagne/50 p-8 sm:p-10">
              <p className="eyebrow text-gold-deep">The short version</p>
              <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
                Cleanse. Treat. Seal. Then leave your skin alone.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Our whole philosophy fits in three steps and one rule: choose well, use less.
              </p>
              <Link href="/shop" className="btn-solid mt-8 self-start">
                Shop the ritual
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
