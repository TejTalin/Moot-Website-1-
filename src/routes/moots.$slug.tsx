import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";
import { editions } from "../lib/site-data";

export const Route = createFileRoute("/moots/$slug")({
  loader: ({ params }) => {
    const edition = editions.find((e) => e.slug === params.slug);
    if (!edition) throw notFound();
    return { edition };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Edition not found — Meridian Moot Court Society" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { edition } = loaderData;
    const title = `${edition.edition} ${edition.title} (${edition.year})`;
    return {
      meta: [
        { title: `${title} — Meridian Moot Court Society` },
        { name: "description", content: `${edition.theme}. ${edition.dates}.` },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: `${edition.theme}. ${edition.dates}.`,
        },
      ],
    };
  },
  component: EditionPage,
});

function EditionPage() {
  const { edition } = Route.useLoaderData();

  return (
    <>
      <PageHeader
        eyebrow={`${edition.edition} · ${edition.year}`}
        title={edition.title}
        intro={edition.theme}
      />

      <section className="container-page py-16">
        <Link
          to="/moots"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"
        >
          <ArrowLeft className="size-4" /> All editions
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {edition.blurb}
            </p>

            <div className="rounded-2xl border border-border bg-surface p-7">
              <h2 className="text-lg">Who can take part</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {edition.eligibility}
              </p>
            </div>

            {edition.results && (
              <div className="rounded-2xl border border-border bg-card p-7">
                <h2 className="text-lg">How it finished</h2>
                <dl className="mt-4 divide-y divide-border">
                  {edition.results.map(
                    (r: { label: string; value: string }) => (
                      <div
                        key={r.label}
                        className="flex flex-wrap justify-between gap-2 py-3 text-sm"
                      >
                        <dt className="text-muted-foreground">{r.label}</dt>
                        <dd className="font-medium">{r.value}</dd>
                      </div>
                    ),
                  )}
                </dl>
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-border bg-card p-7">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Dates
              </p>
              <p className="mt-2 text-xl">{edition.dates}</p>
              {edition.status === "upcoming" ? (
                <Link
                  to="/register"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  Register your team
                </Link>
              ) : (
                <p className="mt-6 rounded-lg bg-surface px-4 py-3 text-sm text-muted-foreground">
                  This edition has wrapped up. Everything from it lives in the
                  archive.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-border p-7">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Documents
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-accent"
                  >
                    <FileText className="size-4 text-accent" />{" "}
                    {edition.rulebook}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-accent"
                  >
                    <Download className="size-4 text-accent" />{" "}
                    {edition.memorialGuidelines}
                  </a>
                </li>
              </ul>
              <Link
                to="/resources"
                className="mt-5 inline-block text-sm text-muted-foreground hover:text-accent"
              >
                All resources →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
