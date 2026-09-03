import { l as e, n as t } from "./index-CD_uPSIO.js";
import { t as n } from "./PageHeader-BF25WZkF.js";
var r = e(),
  i = [
    { caption: `Final round, 4th edition`, year: `2025` },
    { caption: `Researcher's test, morning of day one`, year: `2025` },
    { caption: `Prize night at the old auditorium`, year: `2025` },
    { caption: `Opening ceremony, 3rd edition`, year: `2024` },
    { caption: `Practice rounds with first-years`, year: `2024` },
    { caption: `Memorial exchange, day two`, year: `2024` },
    { caption: `Committee handover`, year: `2023` },
    { caption: `Our first fully national edition`, year: `2023` },
  ];
function a() {
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(n, {
        eyebrow: `Gallery & Alumni`,
        title: `Ten years, in pictures`,
        intro: `Rounds, finals, late-night memorial edits and the handovers in between. We add to this after every edition.`,
      }),
      (0, r.jsxs)(`section`, {
        className: `container-page py-16`,
        children: [
          (0, r.jsx)(`div`, {
            className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
            children: i.map((e, t) =>
              (0, r.jsxs)(
                `figure`,
                {
                  className: `overflow-hidden rounded-2xl border border-border bg-surface ${t % 5 == 0 ? `sm:col-span-2` : ``}`,
                  children: [
                    (0, r.jsx)(`div`, {
                      className: `grid aspect-[4/3] place-items-center`,
                      children: (0, r.jsx)(`span`, {
                        className: `font-display text-3xl text-muted-foreground/40`,
                        children: e.year,
                      }),
                    }),
                    (0, r.jsx)(`figcaption`, {
                      className: `border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground`,
                      children: e.caption,
                    }),
                  ],
                },
                e.caption,
              ),
            ),
          }),
          (0, r.jsxs)(`div`, {
            className: `mt-20`,
            children: [
              (0, r.jsx)(`h2`, {
                className: `text-sm font-semibold uppercase tracking-[0.18em] text-accent`,
                children: `Alumni`,
              }),
              (0, r.jsx)(`p`, {
                className: `mt-3 max-w-2xl text-muted-foreground`,
                children: `The people who set this up and kept it going. Many still judge our practice rounds — usually over a video call, usually at short notice.`,
              }),
              (0, r.jsx)(`div`, {
                className: `mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
                children: t.map((e) =>
                  (0, r.jsxs)(
                    `div`,
                    {
                      className: `rounded-2xl border border-border bg-card p-6`,
                      children: [
                        (0, r.jsx)(`p`, {
                          className: `text-lg font-semibold`,
                          children: e.name,
                        }),
                        (0, r.jsx)(`p`, {
                          className: `mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground`,
                          children: e.year,
                        }),
                        (0, r.jsx)(`p`, {
                          className: `mt-3 text-sm text-muted-foreground`,
                          children: e.now,
                        }),
                      ],
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { a as component };
