import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/site/PageHeader";
import { sponsors } from "../lib/site-data";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors & Knowledge Partners — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "The firms and chambers who back the Meridian National Arbitration Moot as title, knowledge and associate partners.",
      },
      {
        property: "og:title",
        content: "Sponsors & Knowledge Partners — Meridian",
      },
      {
        property: "og:description",
        content:
          "Partner with a national moot that reaches 40+ law schools each year.",
      },
    ],
  }),
  component: Sponsors,
});

function Sponsors() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Sponsors & knowledge partners"
        intro="Our partners make the flagship moot possible — problem review, judging panels, prizes and the small things that make forty visiting teams feel welcome."
      />

      <section className="container-page py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["40+", "law schools reached each year"],
            ["126", "students through our training rounds"],
            ["10", "years of the society"],
          ].map(([n, label]) => (
            <div
              key={label}
              className="rounded-2xl border border-border bg-surface p-7"
            >
              <p className="font-display text-4xl text-accent">{n}</p>
              <p className="mt-2 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-12">
          {sponsors.map((tier) => (
            <div key={tier.tier}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                <h2 className="text-2xl">{tier.tier}</h2>
                <p className="text-sm text-muted-foreground">{tier.note}</p>
              </div>
              <div
                className={`mt-6 grid gap-4 ${
                  tier.names.length === 1
                    ? "sm:grid-cols-1"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {tier.names.map((name) => (
                  <div
                    key={name}
                    className={`flex items-center justify-center rounded-2xl border border-border bg-card text-center transition-colors hover:border-accent ${
                      tier.names.length === 1 ? "px-8 py-16" : "px-6 py-12"
                    }`}
                  >
                    <span
                      className={`font-display tracking-tight ${
                        tier.names.length === 1
                          ? "text-3xl md:text-4xl"
                          : "text-xl"
                      }`}
                    >
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border bg-primary p-10 text-primary-foreground">
          <h2 className="text-3xl">Want to partner with us for 2026?</h2>
          <p className="mt-3 max-w-2xl text-sm opacity-80">
            We'll send you a short deck with tiers, reach and exactly where your
            name shows up. No long forms, and a real student on the other end of
            the email.
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Ask for the deck
          </Link>
        </div>
      </section>
    </>
  );
}
