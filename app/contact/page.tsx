import type { Metadata } from "next";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { ContactForm } from "@/src/components/sections/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a white-label StoryKeeper partner demo."
};

export default function ContactPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl space-y-10 px-6">
        <SectionHeading eyebrow="Contact" title="Book a partner demo" description="Explore how StoryKeeper can run delivery behind the scenes while your brand stays front and center." />
        <ContactForm />
      </div>
    </div>
  );
}
