export function Footer() {
  return (
    <footer className="border-t border-neutral-900 bg-neutral-950">
      <div className="container-page flex flex-col gap-4 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <span>&copy; {new Date().getFullYear()} Daggy Vault. All rights reserved.</span>
        <span className="text-neutral-600">
          Crafted with Next.js, Tailwind CSS & Supabase.
        </span>
      </div>
    </footer>
  );
}

