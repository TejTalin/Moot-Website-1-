import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { alumni } from "../lib/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery & Alumni — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Photographs from past editions of the Meridian National Arbitration Moot, and the alumni who built the society.",
      },
      {
        property: "og:title",
        content: "Gallery & Alumni — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "Ten years of rounds, finals and the people behind them.",
      },
    ],
  }),
  component: Gallery,
});

const moments = [
  { caption: "Final round, 4th edition", year: "2025" },
  { caption: "Researcher's test, morning of day one", year: "2025" },
  { caption: "Prize night at the old auditorium", year: "2025" },
  { caption: "Opening ceremony, 3rd edition", year: "2024" },
  { caption: "Practice rounds with first-years", year: "2024" },
  { caption: "Memorial exchange, day two", year: "2024" },
  { caption: "Committee handover", year: "2023" },
  { caption: "Our first fully national edition", year: "2023" },
];

function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery & Alumni"
        title="Ten years, in pictures"
        intro="Rounds, finals, late-night memorial edits and the handovers in between. We add to this after every edition."
      />

      <section className="container-page py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((m, i) => (
            <figure
              key={m.caption}
              className={`overflow-hidden rounded-2xl border border-border bg-surface ${
                i % 5 === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="grid aspect-[4/3] place-items-center">
                <span className="font-display text-3xl text-muted-foreground/40">
                  {m.year}
                </span>
              </div>
              <figcaption className="border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground">
                {m.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Alumni
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            The people who set this up and kept it going. Many still judge our
            practice rounds — usually over a video call, usually at short
            notice.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {alumni.map((a) => (
              <div
                key={a.name}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <p className="text-lg font-semibold">{a.name}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {a.year}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{a.now}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
