import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <p className="mb-3 text-xs uppercase tracking-[0.2em] text-olive-700">{eyebrow}</p> : null}
      <h2 className="font-serif text-3xl text-charcoal md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-charcoal/70">{description}</p> : null}
    </div>
  );
}
