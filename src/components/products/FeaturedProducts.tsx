"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Product } from "@/lib/types";

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(4);

      if (!error && data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    };

    fetchFeatured();
  }, []);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Featured products</h2>
          <p className="text-sm text-neutral-400">
            A quick glimpse of what&apos;s available in-store.
          </p>
        </div>
        <Link
          href="/products"
          className="hidden text-sm font-medium text-brand-400 hover:text-brand-300 sm:inline-flex"
        >
          View all
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading &&
          Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 animate-pulse rounded-2xl border border-neutral-900 bg-neutral-950"
            />
          ))}

        {!loading &&
          products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition hover:border-brand-500/60 hover:bg-neutral-900"
            >
              <div className="relative h-40 w-full bg-neutral-900">
                {product.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-neutral-500">
                    No image
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1 p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="line-clamp-1 text-sm font-medium">
                    {product.name}
                  </h3>
                  <span className="text-sm font-semibold text-neutral-100">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                {product.category && (
                  <span className="text-[0.7rem] uppercase tracking-[0.2em] text-neutral-500">
                    {product.category}
                  </span>
                )}
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}

