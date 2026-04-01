"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/src/data/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-olive-200/60 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-serif text-xl font-semibold text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
          StoryKeeper <span className="text-olive-700">White Label</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-charcoal/80 transition-colors hover:text-olive-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
              {item.label}
            </Link>
          ))}
          <Button asChild className="rounded-xl bg-olive-700 text-ivory hover:bg-olive-800">
            <Link href={siteConfig.demoHref}>{siteConfig.ctaLabel}</Link>
          </Button>
        </nav>
        <button
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-olive-300 p-2 text-olive-800 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-olive-200 bg-ivory px-6 pb-4 md:hidden">
          <nav className="flex flex-col gap-3 pt-4">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-1 text-charcoal hover:bg-olive-100">
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 rounded-xl bg-olive-700 text-ivory hover:bg-olive-800">
              <Link href={siteConfig.demoHref}>{siteConfig.ctaLabel}</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
