import { LivingBackground } from "./LivingBackground";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <LivingBackground variant="subtle" />
      <div className="container-page py-20 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}
