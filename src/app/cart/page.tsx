"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import type { CartItem, Product } from "@/lib/types";

type CartItemWithProduct = CartItem & { product: Product };

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCart = async () => {
      setError(null);

      const {
        data: { session }
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/auth/login");
        return;
      }

      const userId = session.user.id;

      const { data: cart, error: cartError } = await supabase
        .from("carts")
        .select("id")
        .eq("user_id", userId)
        .maybeSingle();

      if (cartError) {
        setError("Unable to load cart.");
        setLoading(false);
        return;
      }

      if (!cart) {
        setItems([]);
        setLoading(false);
        return;
      }

      const { data: cartItems, error: itemsError } = await supabase
        .from("cart_items")
        .select("id, cart_id, product_id, quantity, products(*)")
        .eq("cart_id", cart.id);

      if (itemsError) {
        setError("Unable to load items.");
        setLoading(false);
        return;
      }

      const mapped =
        cartItems?.map((item: any) => ({
          id: item.id,
          cart_id: item.cart_id,
          product_id: item.product_id,
          quantity: item.quantity,
          product: item.products as Product
        })) ?? [];

      setItems(mapped);
      setLoading(false);
    };

    fetchCart();
  }, [router]);

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) return;
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("id", itemId);
    if (!error) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeItem = async (itemId: string) => {
    const { error } = await supabase.from("cart_items").delete().eq("id", itemId);
    if (!error) {
      setItems((prev) => prev.filter((item) => item.id !== itemId));
    }
  };

  const total = items.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Your cart
        </h1>
        <p className="text-sm text-neutral-400">
          Review the pieces you&apos;d like to explore in-store. No online
          payments are processed.
        </p>
      </div>

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-neutral-900 bg-neutral-950"
            />
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-sm text-neutral-400">
          Your cart is currently empty. Browse the collection and add items
          you&apos;d like to try in-store.
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-950 p-3"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-900">
                  {item.product?.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[0.65rem] text-neutral-500">
                      No image
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-neutral-50">
                        {item.product?.name ?? "Product"}
                      </p>
                      {item.product?.category && (
                        <p className="text-[0.7rem] uppercase tracking-[0.2em] text-neutral-500">
                          {item.product.category}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-neutral-500 hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="h-6 w-6 rounded-full text-neutral-300 hover:bg-neutral-800"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-neutral-100">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="h-6 w-6 rounded-full text-neutral-300 hover:bg-neutral-800"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-neutral-50">
                      ${((item.product?.price ?? 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-400">Estimated total</span>
              <span className="text-lg font-semibold text-neutral-50">
                ${total.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-neutral-500">
              This showroom experience doesn&apos;t process online payments.
              Share your cart in-store and our stylists will help you with
              sizing, styling and checkout.
            </p>
            <button
              type="button"
              className="w-full rounded-full bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400"
            >
              Save for in-store visit
            </button>
            {error && (
              <p className="text-xs text-red-400">
                {error}
              </p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

