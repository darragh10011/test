import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/src/data/site-content";

export function HomeHero() {
  return (
    <section className="bg-ivory py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl leading-tight text-charcoal md:text-5xl">{siteConfig.homepage.hero.title}</h1>
          <p className="mt-6 text-lg text-charcoal/75">{siteConfig.homepage.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild className="rounded-xl bg-olive-700 text-ivory hover:bg-olive-800">
              <Link href="/contact">{siteConfig.ctaLabel}</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl border-olive-600 text-olive-800 hover:bg-olive-100">
              <Link href="/how-it-works">{siteConfig.secondaryCtaLabel}</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-charcoal/70">{siteConfig.homepage.hero.supportLine}</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-olive-200 bg-white p-2 shadow-sm">
          <Image src={siteConfig.assets.heroBookInHand} alt="Premium printed StoryKeeper outcome in hand" width={1200} height={900} className="h-auto w-full rounded-xl object-cover" priority />
        </div>
      </div>
    </section>
  );
}
