import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Email the Meridian Moot Court Society at Ashgrove National Law University about moots, sponsorship or joining the committee.",
      },
      {
        property: "og:title",
        content: "Contact — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "One email address, and we actually reply.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Say hello"
        intro="One inbox, checked every day by a real student. Whether it's a registration question or a sponsorship conversation, write to us."
      />

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8">
            <Mail className="size-5 text-accent" />
            <h2 className="mt-4 text-2xl">meridian@ashgrovenlu.edu</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Registration, rulebook queries, sponsorship, or just curious about
              mooting — same address for all of it.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-8">
            <MapPin className="size-5 text-accent" />
            <h2 className="mt-4 text-2xl">Find us on campus</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Moot Court Hall, Academic Block B
              <br />
              Ashgrove National Law University, Ashgrove
            </p>
            <div className="mt-6 flex gap-4 text-sm">
              {["Instagram", "LinkedIn", "X"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-muted-foreground hover:text-accent"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
