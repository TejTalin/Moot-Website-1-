import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/site/PageHeader";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register a Team — Meridian National Arbitration Moot 2026" },
      {
        name: "description",
        content:
          "Register your team for the 5th Meridian National Arbitration Moot, November 2026. Teams of three, open to law students nationwide.",
      },
      {
        property: "og:title",
        content: "Register a Team — Meridian National Arbitration Moot 2026",
      },
      {
        property: "og:description",
        content:
          "Team details, institution and category — takes about three minutes.",
      },
    ],
  }),
  component: Register,
});

const field =
  "mt-1.5 w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent";

function Register() {
  const [done, setDone] = useState(false);
  const [team, setTeam] = useState("");

  if (done) {
    return (
      <>
        <PageHeader
          eyebrow="Registration"
          title="You're in — thank you!"
          intro="We've got your details and we're glad you're joining us."
        />
        <section className="container-page py-16">
          <div className="max-w-2xl rounded-2xl border border-border bg-card p-8">
            <CheckCircle2 className="size-8 text-accent" />
            <h2 className="mt-4 text-2xl">
              {team ? `${team},` : "Your team"} is registered for the 5th
              Meridian National Arbitration Moot.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A confirmation is on its way to the email you gave us, with the
              rulebook, the moot problem and the payment details. If it hasn't
              arrived within a day, write to us at meridian@ashgrovenlu.edu and
              we'll sort it out.
            </p>
            <button
              type="button"
              onClick={() => setDone(false)}
              className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Register another team
            </button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="5th Edition · November 2026"
        title="Register your team"
        intro="Three students per team — two speakers and one researcher. It takes about three minutes, and you can email us to change anything later."
      />

      <section className="container-page py-16">
        <form
          className="max-w-3xl space-y-10"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setTeam(String(data.get("institution") ?? ""));
            setDone(true);
          }}
        >
          <fieldset className="rounded-2xl border border-border bg-surface p-7">
            <legend className="px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Your institution
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                Institution name
                <input
                  name="institution"
                  required
                  maxLength={120}
                  className={field}
                  placeholder="Whitfield Law College"
                />
              </label>
              <label className="block text-sm">
                City
                <input
                  name="city"
                  required
                  maxLength={80}
                  className={field}
                  placeholder="Ashgrove"
                />
              </label>
              <label className="block text-sm">
                Team code (if your college gave you one)
                <input
                  name="code"
                  maxLength={20}
                  className={field}
                  placeholder="Optional"
                />
              </label>
              <label className="block text-sm">
                Category
                <select
                  name="category"
                  required
                  className={field}
                  defaultValue="five-year"
                >
                  <option value="five-year">Five-year programme</option>
                  <option value="three-year">Three-year programme</option>
                  <option value="llm">LL.M.</option>
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-border bg-surface p-7">
            <legend className="px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Your team
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                Speaker 1
                <input
                  name="speaker1"
                  required
                  maxLength={100}
                  className={field}
                  placeholder="Full name"
                />
              </label>
              <label className="block text-sm">
                Speaker 2
                <input
                  name="speaker2"
                  required
                  maxLength={100}
                  className={field}
                  placeholder="Full name"
                />
              </label>
              <label className="block text-sm">
                Researcher
                <input
                  name="researcher"
                  required
                  maxLength={100}
                  className={field}
                  placeholder="Full name"
                />
              </label>
              <label className="block text-sm">
                Year of study
                <input
                  name="year"
                  required
                  maxLength={20}
                  className={field}
                  placeholder="e.g. 3rd year"
                />
              </label>
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-border bg-surface p-7">
            <legend className="px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              How we reach you
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={255}
                  className={field}
                  placeholder="you@college.edu"
                />
              </label>
              <label className="block text-sm">
                Phone
                <input
                  name="phone"
                  required
                  maxLength={20}
                  className={field}
                  placeholder="10-digit number"
                />
              </label>
              <label className="block text-sm sm:col-span-2">
                Anything we should know?
                <textarea
                  name="notes"
                  rows={3}
                  maxLength={600}
                  className={field}
                  placeholder="Travel, accessibility, dietary needs — anything at all."
                />
              </label>
            </div>
          </fieldset>

          <button
            type="submit"
            className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Send registration
          </button>
        </form>
      </section>
    </>
  );
}
