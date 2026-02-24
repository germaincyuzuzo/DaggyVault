"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(null);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const { error: insertError } = await supabase.from("contact_messages").insert({
      name,
      email,
      message
    });

    if (insertError) {
      setError("Something went wrong. Please try again.");
    } else {
      setSuccess("Message sent. Our team will get back to you soon.");
      e.currentTarget.reset();
    }

    setSubmitting(false);
  };

  return (
    <div className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-start">
      <section className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Visit the showroom
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Share what you&apos;re looking for and we&apos;ll prepare a tailored
            selection for your visit.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-5"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="text-xs font-medium text-neutral-200"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 placeholder:text-neutral-600 focus:border-brand-500"
              placeholder="How should we address you?"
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
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 placeholder:text-neutral-600 focus:border-brand-500"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="text-xs font-medium text-neutral-200"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none ring-0 placeholder:text-neutral-600 focus:border-brand-500"
              placeholder="Tell us what styles, sizes or occasions you have in mind."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Sending..." : "Send message"}
          </button>

          {success && (
            <p className="text-xs text-emerald-400">
              {success}
            </p>
          )}
          {error && (
            <p className="text-xs text-red-400">
              {error}
            </p>
          )}
        </form>
      </section>

      <aside className="space-y-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-5 text-sm text-neutral-300">
        <div>
          <h2 className="text-sm font-semibold text-neutral-100">
            Showroom details
          </h2>
          <p className="mt-1 text-neutral-400">
            Replace this section with your actual address, opening hours and
            contact details.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
            Location
          </p>
          <p className="mt-1">
            123 Fashion District,{" "}
            <span className="text-neutral-400">Your City</span>
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
            Hours
          </p>
          <p className="mt-1">
            Tue–Sat: 11:00 – 19:00
            <br />
            Sun–Mon: Closed
          </p>
        </div>
      </aside>
    </div>
  );
}

