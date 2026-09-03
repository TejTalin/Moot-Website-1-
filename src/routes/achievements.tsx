import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { editions, externalResults } from "../lib/site-data";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements & Results Archive — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "A permanent record of Meridian results: winners, best memorials and best speakers, edition by edition, plus our results at outside moots.",
      },
      {
        property: "og:title",
        content: "Achievements & Results Archive — Meridian",
      },
      {
        property: "og:description",
        content:
          "Winners, memorials and speakers, kept year by year since 2016.",
      },
    ],
  }),
  component: Achievements,
});

function Achievements() {
  const past = editions.filter((e) => e.results);

  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Achievements & results"
        intro="We keep everything. Every edition we've hosted, every result we've brought home, in one place — so the next committee never starts from a blank page."
      />

      <section className="container-page py-16">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Meridian National Arbitration Moot
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-border">
          {past.map((e) => (
            <div
              key={e.slug}
              className="border-b border-border last:border-0 bg-card p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl">
                  {e.edition} ({e.year})
                </h3>
                <span className="text-sm text-muted-foreground">{e.theme}</span>
              </div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {e.results?.map((r) => (
                  <div key={r.label} className="rounded-xl bg-surface p-4">
                    <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {r.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Out on the circuit
        </h2>
        <div className="mt-6 space-y-6">
          {externalResults.map((group) => (
            <div
              key={group.year}
              className="grid gap-4 border-t border-border pt-6 md:grid-cols-[8rem_1fr]"
            >
              <p className="font-display text-2xl text-muted-foreground">
                {group.year}
              </p>
              <ul className="space-y-2">
                {group.entries.map((entry) => (
                  <li key={entry} className="text-base">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
