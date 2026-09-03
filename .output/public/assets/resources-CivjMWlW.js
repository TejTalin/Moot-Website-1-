import { t as e } from "./file-text-jaLD0M6r.js";
import { i as t, l as n } from "./index-CD_uPSIO.js";
import { t as r } from "./PageHeader-BF25WZkF.js";
var i = n(),
  a = [`Moot Problem`, `Clarifications`, `Scoring Sheet`];
function o() {
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(r, {
        eyebrow: `Documents`,
        title: `Rulebook & resources`,
        intro: `Everything you need to prepare, grouped by edition. If something you need is missing, email us and we'll send it the same day.`,
      }),
      (0, i.jsx)(`section`, {
        className: `container-page space-y-10 py-16`,
        children: t.map((t) =>
          (0, i.jsxs)(
            `div`,
            {
              className: `rounded-2xl border border-border bg-surface p-8`,
              children: [
                (0, i.jsxs)(`div`, {
                  className: `flex flex-wrap items-baseline justify-between gap-3`,
                  children: [
                    (0, i.jsxs)(`h2`, {
                      className: `text-2xl`,
                      children: [t.edition, ` · `, t.title],
                    }),
                    (0, i.jsx)(`span`, {
                      className: `text-sm text-muted-foreground`,
                      children: t.year,
                    }),
                  ],
                }),
                (0, i.jsx)(`p`, {
                  className: `mt-2 text-sm text-accent`,
                  children: t.theme,
                }),
                (0, i.jsx)(`ul`, {
                  className: `mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3`,
                  children: [
                    t.rulebook,
                    t.memorialGuidelines,
                    ...a.map(
                      (e) => `MNAM-${t.year}-${e.replace(/\s/g, `-`)}.pdf`,
                    ),
                  ].map((t) =>
                    (0, i.jsx)(
                      `li`,
                      {
                        children: (0, i.jsxs)(`a`, {
                          href: `#`,
                          className: `flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-accent hover:text-accent`,
                          children: [
                            (0, i.jsx)(e, {
                              className: `size-4 shrink-0 text-accent`,
                            }),
                            (0, i.jsx)(`span`, {
                              className: `truncate`,
                              children: t,
                            }),
                          ],
                        }),
                      },
                      t,
                    ),
                  ),
                }),
              ],
            },
            t.slug,
          ),
        ),
      }),
    ],
  });
}
export { o as component };
