import Link from "next/link";
import { FeaturedProducts } from "@/components/products/FeaturedProducts";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 pt-6 md:grid-cols-[3fr,2fr] md:items-center">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400">
            Daggy Vault Showroom
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Premium streetwear & footwear, curated for you.
          </h1>
          <p className="max-w-xl text-sm text-neutral-400 sm:text-base">
            Explore our latest drops in clothing and sneakers. Discover pieces
            that move seamlessly from the city streets to evening events.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400"
            >
              Browse collection
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-neutral-700 px-6 py-2.5 text-sm font-medium text-neutral-100 hover:bg-neutral-900"
            >
              Book a visit
            </Link>
          </div>
        </div>
        <div className="relative h-64 overflow-hidden rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 via-neutral-950 to-brand-950 sm:h-80">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16),_transparent_55%)]" />
          <div className="absolute inset-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-neutral-400">
              <span>New Season Essentials</span>
              <span className="rounded-full bg-neutral-900 px-3 py-1 text-[0.7rem] text-neutral-300">
                In-store only
              </span>
            </div>
            <div className="space-y-3 text-neutral-100">
              <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
                Look • Feel • Move
              </p>
              <p className="text-lg font-medium">
                Visit our physical showroom to experience the fabrics, fits and
                finishes in person.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts />

      <section className="grid gap-8 md:grid-cols-3">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
          <h3 className="text-sm font-semibold">Menswear</h3>
          <p className="mt-1 text-sm text-neutral-400">
            Tailored pieces, elevated basics and statement outerwear.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
          <h3 className="text-sm font-semibold">Womenswear</h3>
          <p className="mt-1 text-sm text-neutral-400">
            Effortless silhouettes and premium fabrics for every occasion.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
          <h3 className="text-sm font-semibold">Footwear</h3>
          <p className="mt-1 text-sm text-neutral-400">
            From heritage sneakers to modern silhouettes, curated for comfort
            and style.
          </p>
        </div>
      </section>
    </div>
  );
}

