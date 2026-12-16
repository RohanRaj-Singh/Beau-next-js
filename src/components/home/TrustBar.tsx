import { Flask, Leaf, Return, Truck } from '@/components/ui/Icons';

const items = [
  { icon: Truck, title: 'Free express shipping', note: 'On orders over Rs 2,000' },
  { icon: Flask, title: 'Dermatologically tested', note: 'Skin-first formulas' },
  { icon: Leaf, title: 'Natural care', note: 'Botanical, considered' },
  { icon: Return, title: 'Easy returns', note: 'Within 7 days of purchase' },
];

export function TrustBar() {
  return (
    <div className="border-y border-espresso/10">
      <div className="shell grid grid-cols-2 gap-x-4 gap-y-6 py-7 lg:grid-cols-4 lg:gap-8">
        {items.map(({ icon: Icon, title, note }) => (
          <div key={title} className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold-deep">
              <Icon className="h-[1.1rem] w-[1.1rem]" />
            </span>
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-wide text-espresso">
                {title}
              </p>
              <p className="mt-1 text-[0.65rem] text-taupe">{note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
