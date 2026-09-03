import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";
import { editions } from "../lib/site-data";

export const Route = createFileRoute("/moots/")({
  head: () => ({
    meta: [
      { title: "Our Moots — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "The Meridian National Arbitration Moot, edition by edition — themes, dates, eligibility and registration.",
      },
      {
        property: "og:title",
        content: "Our Moots — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content:
          "Every edition of the Meridian National Arbitration Moot, past and upcoming.",
      },
    ],
  }),
  component: MootsIndex,
});

function MootsIndex() {
  const upcoming = editions.filter((e) => e.status === "upcoming");
  const past = editions.filter((e) => e.status === "past");

  return (
    <>
      <PageHeader
        eyebrow="Competitions"
        title="Our moots"
        intro="One flagship competition we host every November, plus the moots we travel for. Each edition keeps its own page, so nothing gets lost when the committee changes."
      />

      <section className="container-page py-16">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Upcoming
        </h2>
        <div className="mt-6 space-y-5">
          {upcoming.map((e) => (
            <EditionCard
              key={e.slug}
              slug={e.slug}
              title={`${e.edition} · ${e.title}`}
              theme={e.theme}
              dates={e.dates}
              blurb={e.blurb}
              featured
            />
          ))}
        </div>

        <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Past editions
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {past.map((e) => (
            <EditionCard
              key={e.slug}
              slug={e.slug}
              title={`${e.edition} · ${e.title}`}
              theme={e.theme}
              dates={e.dates}
              blurb={e.blurb}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function EditionCard({
  slug,
  title,
  theme,
  dates,
  blurb,
  featured = false,
}: {
  slug: string;
  title: string;
  theme: string;
  dates: string;
  blurb: string;
  featured?: boolean;
}) {
  return (
    <Link
      to="/moots/$slug"
      params={{ slug }}
      className={`block rounded-2xl border border-border p-8 transition-colors hover:border-accent ${
        featured ? "bg-card" : "bg-surface"
      }`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {dates}
      </p>
      <h3 className={featured ? "mt-3 text-3xl" : "mt-3 text-xl"}>{title}</h3>
      <p className="mt-2 text-base text-accent">{theme}</p>
      <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{blurb}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
        Open edition <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}
