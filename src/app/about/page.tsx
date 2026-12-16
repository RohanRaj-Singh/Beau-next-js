import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Droplet, Flask, Heart, Leaf } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Our story',
  description:
    'BEAU Natural Care is clean, skin-centric beauty: safe, potent formulas that protect and revive your skin.',
};

const values = [
  {
    icon: Leaf,
    title: 'Natural care',
    copy: 'Botanical thinking, considered formulas and a respect for what skin actually needs.',
  },
  {
    icon: Flask,
    title: 'Dermatologically tested',
    copy: 'Every formula is made to be worn comfortably, every day, on real skin.',
  },
  {
    icon: Droplet,
    title: 'Hydration first',
    copy: 'Moisture is the foundation. Creams, serums and washes that leave skin supple, never tight.',
  },
  {
    icon: Heart,
    title: 'Everyday luxury',
    copy: 'Not a special occasion. The small, quiet ritual that makes an ordinary evening feel kept.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow text-gold-deep">Our story</p>
            <h1 className="mt-5 text-display-xl">
              Skin that looks
              <br />
              like <em className="text-gold">skin.</em>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-taupe sm:text-base">
              We believe in radiance that comes naturally. Transparency is our guide; colour is
              our vehicle. We challenge the conventions of clean beauty with safe, potent formulas
              that protect and revive.
            </p>
            <Link href="/shop" className="btn-solid mt-9">
              Shop the collection <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="product-frame aspect-[4/5] overflow-hidden">
              <Image
                src="/beau/editorial/mood-03.jpeg"
                alt="BEAU skincare editorial"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-40 bg-bone p-4 sm:block">
              <p className="font-display text-xl italic text-gold-deep">quietly</p>
              <p className="text-[0.6rem] uppercase tracking-wide text-taupe">
                made for the everyday
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso/10 bg-cream py-20 lg:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow lg:pt-3">The manifesto</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-3xl font-display text-3xl leading-[1.2] text-balance sm:text-4xl lg:text-5xl">
              Beauty should feel like you on your best day, not someone else on theirs. So we make
              <em className="text-gold"> skin-centric </em>
              care: safe, potent, uncomplicated formulas that protect and revive.
            </p>
            <div className="mt-10 grid max-w-2xl gap-6 text-sm leading-relaxed text-taupe sm:grid-cols-2">
              <p>
                At BEAU, we start with the skin in front of us: its texture, its tone, its very
                real days. The goal is never to hide it. It is to leave it looking like itself,
                only more rested.
              </p>
              <p>
                That means hydration you can feel, cleansing that does not strip, and a little
                luxury in the everyday. Fewer steps, chosen well. Nothing that does not earn its
                place on the shelf.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="standard" className="shell scroll-mt-24 py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                The BEAU <em className="text-gold">standard</em>
              </>
            }
            intro="Four ideas, held to every formula we make."
          />
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <div className="border-t border-espresso/15 pt-5">
                <Icon className="h-6 w-6 text-gold-deep" />
                <h2 className="mt-5 font-display text-2xl">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-taupe">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-espresso py-16 text-cream lg:py-20">
        <div className="shell grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {[
            ['08', 'considered formulas'],
            ['01', 'standard for every product'],
            ['07', 'day easy returns'],
            ['00', 'shortcuts'],
          ].map(([number, label], index) => (
            <Reveal key={label} delay={index * 0.06}>
              <p className="font-display text-5xl text-gold lg:text-6xl">{number}</p>
              <p className="mt-2 text-[0.6rem] uppercase tracking-wide text-cream/50">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="product-frame aspect-square overflow-hidden">
              <Image
                src="/beau/editorial/mood-04.jpeg"
                alt="BEAU skincare editorial"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="font-display text-4xl leading-[1.1] text-balance sm:text-5xl">
              “A smile is the best makeup you can
              <em className="text-gold"> wear.</em>”
            </blockquote>
            <p className="mt-6 text-[0.6rem] uppercase tracking-luxe text-taupe">BEAU Natural Care</p>
            <Link href="/shop" className="btn-outline mt-10">
              Find your ritual <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

