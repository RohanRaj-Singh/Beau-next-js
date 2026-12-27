import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowRight } from '@/components/ui/Icons';
import { POLICIES, getPolicy } from '@/data/policies';
import { cn } from '@/lib/utils';

export function generateStaticParams() {
  return POLICIES.map((policy) => ({ slug: policy.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return { title: 'Policy' };
  return { title: policy.title, description: policy.intro };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <>
      <header className="shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow text-gold-deep">{policy.eyebrow}</p>
        <h1 className="mt-4 text-display-md sm:text-display-lg">{policy.title}</h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
          {policy.intro}
        </p>
        <p className="mt-4 text-[0.6rem] uppercase tracking-wide text-taupe/70">
          Last updated · {policy.updated}
        </p>
      </header>

      <section className="shell grid gap-10 pb-20 lg:grid-cols-[0.35fr_1fr] lg:gap-16 lg:pb-28">
        <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Policies</p>
          <ul className="space-y-2">
            {POLICIES.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/policies/${item.slug}`}
                  aria-current={item.slug === policy.slug ? 'page' : undefined}
                  className={cn(
                    'text-sm transition-colors hover:text-espresso',
                    item.slug === policy.slug ? 'text-espresso' : 'text-taupe',
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-ghost mt-8">
            Need help? <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <div className="max-w-2xl space-y-10 border-t border-espresso/10 pt-8">
          {policy.sections.map((section, index) => (
            <section key={section.heading ?? index}>
              {section.heading && <h2 className="text-display-sm">{section.heading}</h2>}
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-taupe sm:text-[0.95rem]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
