import { c as e, l as t, o as n } from "./index-CD_uPSIO.js";
import { t as r } from "./PageHeader-BF25WZkF.js";
var i = t();
function a() {
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(r, {
        eyebrow: `Partnerships`,
        title: `Sponsors & knowledge partners`,
        intro: `Our partners make the flagship moot possible — problem review, judging panels, prizes and the small things that make forty visiting teams feel welcome.`,
      }),
      (0, i.jsxs)(`section`, {
        className: `container-page py-16`,
        children: [
          (0, i.jsx)(`div`, {
            className: `grid gap-4 sm:grid-cols-3`,
            children: [
              [`40+`, `law schools reached each year`],
              [`126`, `students through our training rounds`],
              [`10`, `years of the society`],
            ].map(([e, t]) =>
              (0, i.jsxs)(
                `div`,
                {
                  className: `rounded-2xl border border-border bg-surface p-7`,
                  children: [
                    (0, i.jsx)(`p`, {
                      className: `font-display text-4xl text-accent`,
                      children: e,
                    }),
                    (0, i.jsx)(`p`, {
                      className: `mt-2 text-sm text-muted-foreground`,
                      children: t,
                    }),
                  ],
                },
                t,
              ),
            ),
          }),
          (0, i.jsx)(`div`, {
            className: `mt-16 space-y-12`,
            children: n.map((e) =>
              (0, i.jsxs)(
                `div`,
                {
                  children: [
                    (0, i.jsxs)(`div`, {
                      className: `flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4`,
                      children: [
                        (0, i.jsx)(`h2`, {
                          className: `text-2xl`,
                          children: e.tier,
                        }),
                        (0, i.jsx)(`p`, {
                          className: `text-sm text-muted-foreground`,
                          children: e.note,
                        }),
                      ],
                    }),
                    (0, i.jsx)(`div`, {
                      className: `mt-6 grid gap-4 ${e.names.length === 1 ? `sm:grid-cols-1` : `sm:grid-cols-2 lg:grid-cols-3`}`,
                      children: e.names.map((t) =>
                        (0, i.jsx)(
                          `div`,
                          {
                            className: `flex items-center justify-center rounded-2xl border border-border bg-card text-center transition-colors hover:border-accent ${e.names.length === 1 ? `px-8 py-16` : `px-6 py-12`}`,
                            children: (0, i.jsx)(`span`, {
                              className: `font-display tracking-tight ${e.names.length === 1 ? `text-3xl md:text-4xl` : `text-xl`}`,
                              children: t,
                            }),
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                },
                e.tier,
              ),
            ),
          }),
          (0, i.jsxs)(`div`, {
            className: `mt-16 rounded-2xl border border-border bg-primary p-10 text-primary-foreground`,
            children: [
              (0, i.jsx)(`h2`, {
                className: `text-3xl`,
                children: `Want to partner with us for 2026?`,
              }),
              (0, i.jsx)(`p`, {
                className: `mt-3 max-w-2xl text-sm opacity-80`,
                children: `We'll send you a short deck with tiers, reach and exactly where your name shows up. No long forms, and a real student on the other end of the email.`,
              }),
              (0, i.jsx)(e, {
                to: `/contact`,
                className: `mt-7 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90`,
                children: `Ask for the deck`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { a as component };
