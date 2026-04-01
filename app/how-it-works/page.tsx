import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { modelOwnership, siteConfig } from "@/src/data/site-content";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Understand the front-stage partner experience and back-stage StoryKeeper operations."
};

export default function HowItWorksPage() {
  const journey = [
    "Customer enters a branded storytelling experience.",
    "Customer chooses Speak Your Story or Write It Yourself.",
    "StoryKeeper supports editing, production, and print preparation.",
    "Final digital and printed outcomes are fulfilled to the customer."
  ];

  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl space-y-14 px-6">
        <SectionHeading eyebrow="How it works" title="A premium front-stage experience, powered by reliable back-stage operations" description="Built so your team can stay focused on brand and growth while StoryKeeper runs the service mechanics." />
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-olive-200 bg-white p-8"><h3 className="font-serif text-2xl">Front-stage: what your customers see</h3><ul className="mt-4 space-y-2 text-charcoal/75">{modelOwnership.partnerOwns.map((item) => <li key={item}>• {item}</li>)}</ul></div>
          <div className="rounded-xl border border-olive-200 bg-warm p-8"><h3 className="font-serif text-2xl">Back-stage: what StoryKeeper runs</h3><ul className="mt-4 space-y-2 text-charcoal/75">{modelOwnership.storyKeeperHandles.map((item) => <li key={item}>• {item}</li>)}</ul></div>
        </section>
        <section className="rounded-xl border border-olive-200 p-8">
          <h3 className="font-serif text-2xl">Customer journey overview</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">{journey.map((step, i) => <div key={step} className="rounded-lg border border-olive-200 bg-white p-4"><p className="text-sm text-olive-700">Stage {i + 1}</p><p className="mt-2 text-charcoal/80">{step}</p></div>)}</div>
        </section>
        <section>
          <h3 className="font-serif text-2xl">Real platform touchpoints</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <Image src={siteConfig.assets.promptsPhoneUI} alt="Prompt UI" width={400} height={600} className="rounded-xl border border-olive-200" />
            <Image src={siteConfig.assets.recordPhoneUI} alt="Record UI" width={400} height={600} className="rounded-xl border border-olive-200" />
            <Image src={siteConfig.assets.reviewTabletUI} alt="Review UI" width={400} height={600} className="rounded-xl border border-olive-200" />
            <Image src={siteConfig.assets.archiveLaptopUI} alt="Archive UI" width={400} height={600} className="rounded-xl border border-olive-200" />
          </div>
        </section>
        <section className="rounded-xl border border-olive-200 bg-warm p-8">
          <h3 className="font-serif text-2xl">Launch timeline</h3>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">{siteConfig.homepage.launchSteps.map((step, idx) => <li key={step} className="rounded-lg border border-olive-200 bg-white p-4"><span className="text-sm text-olive-700">{idx + 1}</span><p className="mt-2 text-charcoal/80">{step}</p></li>)}</ol>
        </section>
      </div>
    </div>
  );
}
