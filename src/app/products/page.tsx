"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Product } from "@/lib/types";
import Link from "next/link";

const categories = ["All", "Menswear", "Womenswear", "Footwear"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      let query = supabase.from("products").select("*").order("created_at", {
        ascending: false
      });

      if (selectedCategory !== "All") {
        query = query.eq("category", selectedCategory);
      }

      const { data, error } = await query;

      if (!error && data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    };

    fetchProducts();
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Collection
          </h1>
          <p className="text-sm text-neutral-400">
            Browse the full range of clothing and footwear currently on the
            floor.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              selectedCategory === cat
                ? "bg-brand-500 text-white"
                : "border border-neutral-800 bg-neutral-950 text-neutral-300 hover:bg-neutral-900"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading &&
          Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-72 animate-pulse rounded-2xl border border-neutral-900 bg-neutral-950"
            />
          ))}

        {!loading &&
          products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition hover:border-brand-500/60 hover:bg-neutral-900"
            >
              <div className="relative h-48 w-full bg-neutral-900">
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
              <div className="flex flex-1 flex-col gap-1 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="line-clamp-1 text-sm font-medium">
                    {product.name}
                  </h2>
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

        {!loading && products.length === 0 && (
          <div className="col-span-full rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-sm text-neutral-400">
            No products found for this category yet.
          </div>
        )}
      </div>
    </div>
  );
}

