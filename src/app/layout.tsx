import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Daggy Vault Showroom",
  description: "Modern showroom for premium clothing & footwear."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-neutral-950 text-neutral-50">
        <Navbar />
        <main className="flex-1 pt-20 pb-10">
          <div className="container-page">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}

