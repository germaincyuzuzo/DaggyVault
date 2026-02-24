"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function RegisterPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("full_name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password
    });

    if (signUpError || !data.user) {
      setError(signUpError?.message || "Unable to create account.");
      setSubmitting(false);
      return;
    }

    // Auto-create profile row
    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      full_name: fullName
    });

    if (profileError) {
      // Non-blocking, but we inform for debugging.
      setError("Account created, but profile setup failed. Please contact support.");
      setSubmitting(false);
      return;
    }

    setSuccess(
      "Account created. Please check your email to confirm, then log in."
    );
    setSubmitting(false);

    // Optionally redirect after a short delay
    setTimeout(() => {
      router.push("/auth/login");
    }, 1500);
  };

  return (
    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-neutral-800 bg-neutral-950 p-6">
      <h1 className="text-xl font-semibold tracking-tight">Create account</h1>
      <p className="mt-1 text-sm text-neutral-400">
        Set up your showroom profile to keep track of the looks you love.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="full_name"
            className="text-xs font-medium text-neutral-200"
          >
            Full name
          </label>
          <input
            id="full_name"
            name="full_name"
            required
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-600 focus:border-brand-500"
            placeholder="What should we call you?"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium text-neutral-200"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-600 focus:border-brand-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="text-xs font-medium text-neutral-200"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-600 focus:border-brand-500"
            placeholder="At least 6 characters"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? "Creating account..." : "Create account"}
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
      </form>

      <p className="mt-4 text-xs text-neutral-500">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="font-medium text-brand-400 hover:text-brand-300"
        >
          Sign in
        </Link>
        .
      </p>
    </div>
  );
}

