import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { features, modelOwnership, printedGallery, serviceModes, siteConfig, useCases, valueIcons } from "@/src/data/site-content";

export function ValueStrip() {
  return (
    <section className="py-14">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-2 lg:grid-cols-4">
        {siteConfig.homepage.valueStrip.map((item, idx) => {
          const Icon = valueIcons[idx];
          return (
            <Card key={item.title} className="rounded-xl border-olive-200 bg-white/80">
              <CardHeader><Icon className="h-5 w-5 text-gold" /><CardTitle className="mt-2 font-serif text-xl">{item.title}</CardTitle></CardHeader>
              <CardContent className="text-sm text-charcoal/70">{item.body}</CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="bg-warm py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Services" title="Two flexible service modes under one partner offer" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {serviceModes.map((service) => (
            <Card key={service.slug} className="rounded-xl border-olive-200 bg-white shadow-sm">
              <CardHeader><CardTitle className="font-serif text-2xl">{service.title}</CardTitle></CardHeader>
              <CardContent>
                <Image src={service.image} alt={service.imageAlt} width={900} height={600} className="mb-6 rounded-xl border border-olive-100" />
                <ul className="space-y-2 text-sm text-charcoal/80">{service.bullets.map((bullet) => <li key={bullet}>• {bullet}</li>)}</ul>
                <Button asChild variant="ghost" className="mt-6 px-0 text-olive-800 hover:bg-transparent hover:text-olive-900"><Link href="/services">Explore services <ArrowRight className="h-4 w-4" /></Link></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhiteLabelModel() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="A clear white-label operating model" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="rounded-xl border-olive-200"><CardHeader><CardTitle className="font-serif">What your team owns</CardTitle></CardHeader><CardContent><ul className="space-y-2 text-charcoal/75">{modelOwnership.partnerOwns.map((item) => <li key={item}>• {item.toLowerCase()}</li>)}</ul></CardContent></Card>
          <Card className="rounded-xl border-olive-200"><CardHeader><CardTitle className="font-serif">What StoryKeeper handles</CardTitle></CardHeader><CardContent><ul className="space-y-2 text-charcoal/75">{modelOwnership.storyKeeperHandles.map((item) => <li key={item}>• {item.toLowerCase()}</li>)}</ul></CardContent></Card>
        </div>
        <p className="mt-6 text-center text-charcoal/70">Your customers experience your brand. StoryKeeper quietly powers the delivery.</p>
      </div>
    </section>
  );
}

export function FeatureGrid() {
  return (
    <section className="bg-warm py-20"><div className="mx-auto max-w-6xl px-6"><SectionHeading title="Product capabilities your brand can offer" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{features.map((feature) => {
        const Icon = feature.icon;
        return <Card key={feature.title} className="rounded-xl border-olive-200 bg-white"><CardHeader><Image src={feature.image} alt={feature.imageAlt} width={800} height={500} className="rounded-lg border border-olive-100" /><CardTitle className="mt-4 flex items-center gap-2 font-serif text-xl"><Icon className="h-5 w-5 text-gold" />{feature.title}</CardTitle></CardHeader><CardContent className="text-sm text-charcoal/75">{feature.description}</CardContent></Card>;
      })}</div></div></section>
  );
}

export function LaunchSteps() {
  return (
    <section className="py-20"><div className="mx-auto max-w-6xl px-6"><SectionHeading title="Launch in four deliberate steps" />
      <div className="mt-10 grid gap-4 md:grid-cols-4">{siteConfig.homepage.launchSteps.map((step, index) => <div key={step} className="rounded-xl border border-olive-200 bg-white p-6"><p className="text-sm text-olive-700">Step {index + 1}</p><p className="mt-2 font-medium text-charcoal">{step}</p></div>)}</div></div></section>
  );
}

export function UseCaseOverview() {
  return (
    <section className="bg-warm py-20"><div className="mx-auto max-w-6xl px-6"><SectionHeading title="Example partner fits" description="These are common categories where white-label storytelling can add value. They are examples, not case studies." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{useCases.map((item) => { const Icon = item.icon; return <Card key={item.title} className="rounded-xl border-olive-200 bg-white"><CardHeader><CardTitle className="flex items-center gap-2 font-serif text-xl"><Icon className="h-5 w-5 text-gold" />{item.title}</CardTitle></CardHeader><CardContent className="text-sm text-charcoal/75">{item.description}</CardContent></Card>;})}</div></div></section>
  );
}

export function FAQSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.homepage.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
  };

  return (
    <section className="py-20"><div className="mx-auto max-w-4xl px-6"><SectionHeading title="Frequently asked questions" />
      <div className="mt-8 space-y-4">{siteConfig.homepage.faq.map((faq) => <Card key={faq.question} className="rounded-xl border-olive-200"><CardHeader><CardTitle className="font-serif text-xl">{faq.question}</CardTitle></CardHeader><CardContent className="text-charcoal/75">{faq.answer}</CardContent></Card>)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div></section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-olive-900 py-20 text-ivory"><div className="mx-auto max-w-4xl px-6 text-center"><h2 className="font-serif text-3xl md:text-4xl">Launch under your brand. Let StoryKeeper power the delivery.</h2><p className="mx-auto mt-4 max-w-2xl text-ivory/80">Offer a premium storytelling experience without building the service infrastructure yourself.</p><Button asChild className="mt-8 rounded-xl bg-gold text-charcoal hover:bg-gold/90"><Link href="/contact">Book a Partner Demo</Link></Button></div></section>
  );
}

export function PrintedGallery() {
  return <section className="py-16"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">{printedGallery.map((img) => <Image key={img} src={img} alt="StoryKeeper printed book outcome" width={600} height={800} className="rounded-xl border border-olive-200" />)}</div></section>;
}
