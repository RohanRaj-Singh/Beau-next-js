import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getJournalEntries } from '@/lib/journal';

export async function JournalTeaser() {
  const entries = (await getJournalEntries()).slice(0, 3);

  return (
    <section className="shell py-20 lg:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="The journal"
          title={
            <>
              Notes on <em className="text-gold">slowing down</em>
            </>
          }
        />
        <Link href="/journal" className="btn-ghost shrink-0 pb-1">
          Read the journal <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:mt-16">
        {entries.map((entry, index) => (
          <Reveal key={entry.slug} delay={index * 0.07}>
            <Link href={`/journal/${entry.slug}`} className="group block">
              <div className="product-frame aspect-[4/3] overflow-hidden">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-[0.55rem] uppercase tracking-wide text-taupe">
                <span className="text-gold-deep">{entry.category}</span>
                <span className="h-px w-4 bg-espresso/20" aria-hidden />
                <span>{entry.readTime}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl leading-snug">{entry.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-taupe">
                {entry.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-wide text-espresso">
                Continue reading
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
