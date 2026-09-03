import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { committee } from "../lib/site-data";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Executive Committee — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Meet the students running Meridian this year — convenor, vice convenor, treasurer, editorial, training and outreach.",
      },
      {
        property: "og:title",
        content: "Executive Committee — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "The 2026 committee, and how to reach any of us.",
      },
    ],
  }),
  component: Team,
});

function Team() {
  return (
    <>
      <PageHeader
        eyebrow="2026 Committee"
        title="The people running Meridian"
        intro="Every role is held by a student, and the whole committee changes hands each year. If you're on campus and want in, come to a Wednesday session and say hello."
      />

      <section className="container-page py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {committee.map((m) => (
            <article
              key={m.name}
              className="overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent"
            >
              <div className="grid aspect-[4/3] place-items-center bg-surface">
                <span className="font-display text-5xl text-muted-foreground/50">
                  {m.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-accent">
                  {m.role}
                </p>
                <h2 className="mt-2 text-xl">{m.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
