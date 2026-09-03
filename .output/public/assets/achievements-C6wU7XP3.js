import { a as e, i as t, l as n } from "./index-CD_uPSIO.js";
import { t as r } from "./PageHeader-BF25WZkF.js";
var i = n();
function a() {
  let n = t.filter((e) => e.results);
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(r, {
        eyebrow: `Archive`,
        title: `Achievements & results`,
        intro: `We keep everything. Every edition we've hosted, every result we've brought home, in one place — so the next committee never starts from a blank page.`,
      }),
      (0, i.jsxs)(`section`, {
        className: `container-page py-16`,
        children: [
          (0, i.jsx)(`h2`, {
            className: `text-sm font-semibold uppercase tracking-[0.18em] text-accent`,
            children: `Meridian National Arbitration Moot`,
          }),
          (0, i.jsx)(`div`, {
            className: `mt-6 overflow-hidden rounded-2xl border border-border`,
            children: n.map((e) =>
              (0, i.jsxs)(
                `div`,
                {
                  className: `border-b border-border last:border-0 bg-card p-7`,
                  children: [
                    (0, i.jsxs)(`div`, {
                      className: `flex flex-wrap items-baseline justify-between gap-2`,
                      children: [
                        (0, i.jsxs)(`h3`, {
                          className: `text-xl`,
                          children: [e.edition, ` (`, e.year, `)`],
                        }),
                        (0, i.jsx)(`span`, {
                          className: `text-sm text-muted-foreground`,
                          children: e.theme,
                        }),
                      ],
                    }),
                    (0, i.jsx)(`dl`, {
                      className: `mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
                      children: e.results?.map((e) =>
                        (0, i.jsxs)(
                          `div`,
                          {
                            className: `rounded-xl bg-surface p-4`,
                            children: [
                              (0, i.jsx)(`dt`, {
                                className: `text-xs uppercase tracking-[0.14em] text-muted-foreground`,
                                children: e.label,
                              }),
                              (0, i.jsx)(`dd`, {
                                className: `mt-1.5 text-sm font-medium`,
                                children: e.value,
                              }),
                            ],
                          },
                          e.label,
                        ),
                      ),
                    }),
                  ],
                },
                e.slug,
              ),
            ),
          }),
          (0, i.jsx)(`h2`, {
            className: `mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-accent`,
            children: `Out on the circuit`,
          }),
          (0, i.jsx)(`div`, {
            className: `mt-6 space-y-6`,
            children: e.map((e) =>
              (0, i.jsxs)(
                `div`,
                {
                  className: `grid gap-4 border-t border-border pt-6 md:grid-cols-[8rem_1fr]`,
                  children: [
                    (0, i.jsx)(`p`, {
                      className: `font-display text-2xl text-muted-foreground`,
                      children: e.year,
                    }),
                    (0, i.jsx)(`ul`, {
                      className: `space-y-2`,
                      children: e.entries.map((e) =>
                        (0, i.jsx)(
                          `li`,
                          { className: `text-base`, children: e },
                          e,
                        ),
                      ),
                    }),
                  ],
                },
                e.year,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
export { a as component };
