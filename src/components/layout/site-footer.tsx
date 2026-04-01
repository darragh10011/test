import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/src/data/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-olive-200 bg-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-serif text-2xl text-charcoal">Own the brand experience.</p>
          <p className="mt-2 text-sm text-charcoal/70">StoryKeeper handles service delivery behind the scenes.</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex flex-wrap gap-4 text-sm">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-charcoal/80 hover:text-olive-700">
                {item.label}
              </Link>
            ))}
          </div>
          <Button asChild variant="outline" className="rounded-xl border-olive-500 text-olive-800 hover:bg-olive-100">
            <Link href={siteConfig.demoHref}>Talk to Partnerships</Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
