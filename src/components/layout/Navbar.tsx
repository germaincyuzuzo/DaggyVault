"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(!!data.session);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-neutral-900/80 bg-neutral-950/80 backdrop-blur">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-brand-500" />
          <span className="text-lg font-semibold tracking-tight">
            Daggy Vault
          </span>
        </Link>

        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-800 bg-neutral-950 text-sm text-neutral-200 hover:bg-neutral-900 md:hidden"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-neutral-200" />
            <span className="block h-0.5 w-5 bg-neutral-200" />
          </div>
        </button>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-brand-400"
                  : "text-neutral-300 hover:text-neutral-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {!isAuthenticated ? (
            <Link
              href="/auth/login"
              className="rounded-full bg-brand-500 px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400"
            >
              Sign in
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="rounded-full border border-neutral-700 px-4 py-1.5 text-sm font-medium text-neutral-100 hover:bg-neutral-900"
            >
              Log out
            </button>
          )}
        </div>
      </nav>

      {isOpen && (
        <div className="border-t border-neutral-900 bg-neutral-950 md:hidden">
          <div className="container-page flex flex-col gap-2 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium py-1 ${
                  pathname === link.href
                    ? "text-brand-400"
                    : "text-neutral-300 hover:text-neutral-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {!isAuthenticated ? (
              <Link
                href="/auth/login"
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-500 px-4 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400"
              >
                Sign in
              </Link>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-neutral-700 px-4 py-1.5 text-sm font-medium text-neutral-100 hover:bg-neutral-900"
              >
                Log out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

