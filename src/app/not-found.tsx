import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-gold-deep">404</p>
      <h1 className="mt-4 max-w-xl text-display-lg text-balance">
        Lost, but in a <em className="text-gold">lovely</em> place.
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">
        The page you were looking for has moved, or never existed. The collection, however, is
        right this way.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn-solid">
          Shop the collection
        </Link>
        <Link href="/" className="btn-outline">
          Back home
        </Link>
      </div>
    </section>
  );
}
