import { Marquee } from '@/components/ui/Marquee';

const words = ['Quiet luxury', 'Skin first', 'Made for everyday', 'BEAU Natural Care'];

export function MarqueeStrip() {
  return (
    <div className="border-b border-espresso/10 py-5">
      <Marquee duration={42}>
        {words.map((word) => (
          <span key={word} className="flex items-center">
            <span className="px-6 font-display text-2xl italic text-espresso/80 sm:text-3xl">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
