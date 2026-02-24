"use client";

import { useEffect, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import type { Product } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();

      if (error) {
        setError("Unable to load product.");
      } else if (!data) {
        notFound();
      } else {
        setProduct(data as Product);
      }

      setLoading(false);
    };

    fetchProduct();
  }, [params.id]);

  const handleAddToCart = async () => {
    setError(null);
    setSuccess(null);
    setAdding(true);

    const {
      data: { session }
    } = await supabase.auth.getSession();

    if (!session) {
      setError("Please log in to manage your cart.");
      setAdding(false);
      router.push("/auth/login");
      return;
    }

    const userId = session.user.id;

    // Ensure a cart exists for this user
    const { data: existingCart, error: cartError } = await supabase
      .from("carts")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (cartError && cartError.code !== "PGRST116") {
      setError("Unable to create cart.");
      setAdding(false);
      return;
    }

    let cartId = existingCart?.id;

    if (!cartId) {
      const { data: newCart, error: insertError } = await supabase
        .from("carts")
        .insert({ user_id: userId })
        .select("*")
        .single();

      if (insertError || !newCart) {
        setError("Unable to create cart.");
        setAdding(false);
        return;
      }

      cartId = newCart.id;
    }

    // Upsert cart item
    const { data: existingItem, error: itemError } = await supabase
      .from("cart_items")
      .select("*")
      .eq("cart_id", cartId)
      .eq("product_id", params.id)
      .maybeSingle();

    if (itemError && itemError.code !== "PGRST116") {
      setError("Unable to update cart.");
      setAdding(false);
      return;
    }

    if (existingItem) {
      const { error: updateError } = await supabase
        .from("cart_items")
        .update({ quantity: existingItem.quantity + 1 })
        .eq("id", existingItem.id);

      if (updateError) {
        setError("Unable to update cart.");
        setAdding(false);
        return;
      }
    } else {
      const { error: insertItemError } = await supabase
        .from("cart_items")
        .insert({
          cart_id: cartId,
          product_id: params.id,
          quantity: 1
        });

      if (insertItemError) {
        setError("Unable to add item to cart.");
        setAdding(false);
        return;
      }
    }

    setSuccess("Added to your cart.");
    setAdding(false);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-40 animate-pulse rounded-md bg-neutral-900" />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="h-80 animate-pulse rounded-3xl bg-neutral-900" />
          <div className="space-y-4">
            <div className="h-6 w-1/2 animate-pulse rounded-md bg-neutral-900" />
            <div className="h-4 w-1/3 animate-pulse rounded-md bg-neutral-900" />
            <div className="h-24 w-full animate-pulse rounded-md bg-neutral-900" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-sm text-neutral-400">
        Product not found.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <button
        onClick={() => router.back()}
        className="text-xs font-medium text-neutral-400 hover:text-neutral-200"
      >
        ← Back
      </button>

      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950">
          <div className="relative h-80 w-full bg-neutral-900 sm:h-96">
            {product.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image_url}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                No image available
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {product.name}
            </h1>
            {product.category && (
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-neutral-500">
                {product.category}
              </p>
            )}
          </div>

          <p className="text-sm text-neutral-300">{product.description}</p>

          <div className="text-xl font-semibold text-neutral-50">
            ${product.price.toFixed(2)}
          </div>

          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="inline-flex min-w-[160px] items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {adding ? "Adding..." : "Add to cart"}
            </button>
            {error && (
              <p className="text-xs text-red-400">
                {error}
              </p>
            )}
            {success && (
              <p className="text-xs text-emerald-400">
                {success}
              </p>
            )}
            <p className="text-xs text-neutral-500">
              This is a showroom only experience. No online payment is
              processed. Our team will follow up in-store.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

