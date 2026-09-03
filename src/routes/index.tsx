import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Trophy } from "lucide-react";
import { LivingBackground } from "../components/site/LivingBackground";
import { editions } from "../lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Meridian Moot Court Society — Ashgrove National Law University",
      },
      {
        name: "description",
        content:
          "Advocacy, argument and excellence since 2016. The moot court and dispute resolution committee of Ashgrove National Law University.",
      },
      {
        property: "og:title",
        content:
          "Meridian Moot Court Society — Ashgrove National Law University",
      },
      {
        property: "og:description",
        content:
          "Home of the Meridian National Arbitration Moot. Registrations open for the 5th edition, November 2026.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const flagship = editions[0]!;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <LivingBackground />
        <div className="container-page py-24 md:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Ashgrove National Law University
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[0.98] md:text-7xl lg:text-8xl">
            Meridian Moot Court Society
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            Advocacy, argument, and excellence since 2016.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/moots"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              See our moots <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Register a team
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-5 py-4 md:grid-cols-2">
        <article className="rounded-2xl border border-border bg-card p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <CalendarDays className="size-4" /> Registrations open
          </div>
          <h2 className="mt-4 text-2xl">
            5th Meridian National Arbitration Moot, 2026
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {flagship.theme} · {flagship.dates}. Open to law students across the
            country.
          </p>
          <Link
            to="/moots/$slug"
            params={{ slug: flagship.slug }}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
          >
            Read the details <ArrowRight className="size-4" />
          </Link>
        </article>

        <article className="rounded-2xl border border-border bg-primary p-8 text-primary-foreground">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
            <Trophy className="size-4" /> Recent result
          </div>
          <h2 className="mt-4 text-2xl">
            Semi-Finalists — Justice Kavanagh Memorial Moot, 2025
          </h2>
          <p className="mt-3 text-sm opacity-80">
            Our team argued through four rounds and came home with a lot of
            notes, a lot of pride, and a plan for next year.
          </p>
          <Link
            to="/achievements"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4"
          >
            See the full archive <ArrowRight className="size-4" />
          </Link>
        </article>
      </section>

      <section className="container-page py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              About the society
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl">
              Started by students who wanted somewhere to practise.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              In 2016, a group of final-year students at Ashgrove NLU kept
              booking the same empty classroom to run practice rounds for each
              other. There was no coaching, no archive of old problems, and no
              one to tell them whether an argument landed. So they built one — a
              proper home for moot training on campus.
            </p>
            <p>
              Ten years on, Meridian runs its own national competition, the
              Meridian National Arbitration Moot, and sends teams to moots
              across the country. We train first-years from scratch every
              August, keep every problem and memorial we have ever written, and
              hand the whole thing over to the next committee each year.
            </p>
            <p className="text-foreground">
              If you are a student here and want to try mooting, you do not need
              experience. Just turn up.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
