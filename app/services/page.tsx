import type { Metadata } from "next";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { features, printedGallery, serviceModes } from "@/src/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Speak Your Story and Write It Yourself services available under your own brand."
};

export default function ServicesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-6">
        <SectionHeading eyebrow="Services" title="Two premium storytelling modes your brand can offer" description="Support customers who prefer speaking and customers who prefer writing, all within a single branded partner experience." />
        <div className="grid gap-6 lg:grid-cols-2">
          {serviceModes.map((mode) => (
            <Card key={mode.slug} className="rounded-xl border-olive-200">
              <CardHeader><CardTitle className="font-serif text-3xl">{mode.title}</CardTitle></CardHeader>
              <CardContent className="space-y-4"><Image src={mode.image} alt={mode.imageAlt} width={1200} height={800} className="rounded-xl" />
                <p className="text-charcoal/75">{mode.summary}</p>
                <ul className="space-y-2 text-sm text-charcoal/75">{mode.bullets.map((b) => <li key={b}>• {b}</li>)}</ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <section className="rounded-xl border border-olive-200 bg-warm p-8">
          <h2 className="font-serif text-2xl">Shared capabilities across both modes</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{features.map((feature) => <div key={feature.title} className="rounded-xl border border-olive-200 bg-white p-4"><p className="font-medium">{feature.title}</p><p className="mt-2 text-sm text-charcoal/70">{feature.description}</p></div>)}</div>
        </section>
        <section className="grid gap-6 md:grid-cols-2">
          <Card className="rounded-xl border-olive-200"><CardHeader><CardTitle className="font-serif">Who Speak Your Story suits best</CardTitle></CardHeader><CardContent className="text-charcoal/75">Ideal for customers who want a conversational format and prefer to speak memories naturally instead of typing long-form copy.</CardContent></Card>
          <Card className="rounded-xl border-olive-200"><CardHeader><CardTitle className="font-serif">Who Write It Yourself suits best</CardTitle></CardHeader><CardContent className="text-charcoal/75">Ideal for customers who want drafting control, iterative editing, and optional voice-to-text support while writing at their own pace.</CardContent></Card>
        </section>
        <section>
          <h2 className="mb-4 font-serif text-2xl">Printed outcomes your brand can deliver</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{printedGallery.map((img) => <Image key={img} src={img} alt="Printed full-colour hardcover StoryKeeper output" width={600} height={800} className="rounded-xl border border-olive-200" />)}</div>
        </section>
      </div>
    </div>
  );
}
