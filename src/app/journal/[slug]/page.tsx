import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Newsletter } from '@/components/home/Newsletter';
import { ArrowLeft, ArrowRight } from '@/components/ui/Icons';
import { getJournalEntries, getJournalEntry } from '@/lib/journal';

export async function generateStaticParams() {
  const entries = await getJournalEntries();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getJournalEntry(slug);
  if (!entry) return { title: 'Journal' };
  return {
    title: entry.title,
    description: entry.excerpt,
    openGraph: {
      title: entry.title,
      description: entry.excerpt,
      images: [entry.image],
    },
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await getJournalEntry(slug);
  if (!entry) notFound();

  const sections = entry.sections?.length ? entry.sections : [{ text: entry.excerpt }];

  return (
    <>
      <article>
        <header className="shell pb-8 pt-10 lg:pb-12 lg:pt-14">
          <Link href="/journal" className="btn-ghost text-taupe">
            <ArrowLeft className="h-4 w-4" /> The journal
          </Link>
          <div className="mt-7 flex flex-wrap items-center gap-3 text-[0.55rem] uppercase tracking-wide text-taupe">
            <span className="text-gold-deep">{entry.category}</span>
            <span className="h-px w-4 bg-espresso/20" aria-hidden />
            <span>{entry.readTime}</span>
            <span className="h-px w-4 bg-espresso/20" aria-hidden />
            <span>{entry.date}</span>
          </div>
          <h1 className="mt-4 max-w-3xl text-display-md sm:text-display-lg">{entry.title}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
            {entry.excerpt}
          </p>
        </header>

        <div className="shell">
          <div className="product-frame relative aspect-[16/10] overflow-hidden lg:aspect-[21/9]">
            <Image
              src={entry.image}
              alt={entry.title}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 78rem"
              className="object-cover"
            />
          </div>
        </div>

        <div className="shell py-14 lg:py-20">
          <div className="mx-auto max-w-2xl space-y-10">
            {sections.map((section, index) => {
              const isLead = index === 0 && !section.heading;
              return (
                <section key={`${section.heading ?? 'block'}-${index}`}>
                  {section.heading && (
                    <h2 className="font-display text-3xl leading-tight">{section.heading}</h2>
                  )}
                  {section.text && (
                    <p
                      className={
                        isLead
                          ? 'text-lg leading-relaxed text-espresso/85 sm:text-xl'
                          : section.heading
                            ? 'mt-3 text-sm leading-relaxed text-taupe sm:text-base'
                            : 'text-sm leading-relaxed text-taupe sm:text-base'
                      }
                    >
                      {section.text}
                    </p>
                  )}
                </section>
              );
            })}
          </div>

          <div className="mx-auto mt-16 flex max-w-2xl flex-col items-start justify-between gap-5 border-t border-espresso/10 pt-8 sm:flex-row sm:items-center">
            <Link href="/journal" className="btn-ghost">
              <ArrowLeft className="h-4 w-4" /> All stories
            </Link>
            <Link href="/shop" className="btn-solid">
              Shop the ritual <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>

      <Newsletter />
    </>
  );
}
