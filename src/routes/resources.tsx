import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";
import { editions } from "../lib/site-data";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Rulebook & Resources — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Rulebooks, memorial guidelines, moot problems and clarifications, grouped by competition and edition.",
      },
      {
        property: "og:title",
        content: "Rulebook & Resources — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content:
          "Everything you need to prepare, grouped by edition so nothing is buried.",
      },
    ],
  }),
  component: Resources,
});

const extras = ["Moot Problem", "Clarifications", "Scoring Sheet"];

function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Documents"
        title="Rulebook & resources"
        intro="Everything you need to prepare, grouped by edition. If something you need is missing, email us and we'll send it the same day."
      />

      <section className="container-page space-y-10 py-16">
        {editions.map((e) => (
          <div
            key={e.slug}
            className="rounded-2xl border border-border bg-surface p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl">
                {e.edition} · {e.title}
              </h2>
              <span className="text-sm text-muted-foreground">{e.year}</span>
            </div>
            <p className="mt-2 text-sm text-accent">{e.theme}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                e.rulebook,
                e.memorialGuidelines,
                ...extras.map(
                  (x) => `MNAM-${e.year}-${x.replace(/\s/g, "-")}.pdf`,
                ),
              ].map((doc) => (
                <li key={doc}>
                  <a
                    href="#"
                    className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    <FileText className="size-4 shrink-0 text-accent" />
                    <span className="truncate">{doc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
