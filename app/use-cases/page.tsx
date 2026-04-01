import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { useCases } from "@/src/data/site-content";

export const metadata: Metadata = {
  title: "Use Cases",
  description: "Explore example partner categories for white-label StoryKeeper offerings."
};

export default function UseCasesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl space-y-14 px-6">
        <SectionHeading eyebrow="Use cases" title="Example partner categories" description="These scenarios show where this model can be useful. They are directional examples, not claimed outcomes." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <Card key={useCase.title} className="rounded-xl border-olive-200">
                <CardHeader><CardTitle className="flex items-center gap-2 font-serif text-xl"><Icon className="h-5 w-5 text-gold" />{useCase.title}</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm text-charcoal/75"><p>{useCase.description}</p><p>{useCase.detail}</p></CardContent>
              </Card>
            );
          })}
        </div>
        <section className="rounded-xl border border-olive-200 bg-olive-900 p-10 text-center text-ivory">
          <h2 className="font-serif text-3xl">Discuss fit for your business model</h2>
          <p className="mx-auto mt-3 max-w-2xl text-ivory/80">Our team can help you evaluate service-mode mix, delivery model, and rollout sequencing for your category.</p>
          <Button asChild className="mt-6 rounded-xl bg-gold text-charcoal hover:bg-gold/90"><Link href="/contact">Contact sales</Link></Button>
        </section>
      </div>
    </div>
  );
}
