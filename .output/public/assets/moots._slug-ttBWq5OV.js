import { t as e } from "./file-text-jaLD0M6r.js";
import { c as t, l as n, s as r, t as i } from "./index-CD_uPSIO.js";
import { t as a } from "./PageHeader-BF25WZkF.js";
var o = r(`arrow-left`, [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ]),
  s = r(`download`, [
    [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
  ]),
  c = n();
function l() {
  let { edition: n } = i.useLoaderData();
  return (0, c.jsxs)(c.Fragment, {
    children: [
      (0, c.jsx)(a, {
        eyebrow: `${n.edition} · ${n.year}`,
        title: n.title,
        intro: n.theme,
      }),
      (0, c.jsxs)(`section`, {
        className: `container-page py-16`,
        children: [
          (0, c.jsxs)(t, {
            to: `/moots`,
            className: `inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent`,
            children: [(0, c.jsx)(o, { className: `size-4` }), ` All editions`],
          }),
          (0, c.jsxs)(`div`, {
            className: `mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]`,
            children: [
              (0, c.jsxs)(`div`, {
                className: `space-y-8`,
                children: [
                  (0, c.jsx)(`p`, {
                    className: `text-lg leading-relaxed text-muted-foreground`,
                    children: n.blurb,
                  }),
                  (0, c.jsxs)(`div`, {
                    className: `rounded-2xl border border-border bg-surface p-7`,
                    children: [
                      (0, c.jsx)(`h2`, {
                        className: `text-lg`,
                        children: `Who can take part`,
                      }),
                      (0, c.jsx)(`p`, {
                        className: `mt-3 text-sm leading-relaxed text-muted-foreground`,
                        children: n.eligibility,
                      }),
                    ],
                  }),
                  n.results &&
                    (0, c.jsxs)(`div`, {
                      className: `rounded-2xl border border-border bg-card p-7`,
                      children: [
                        (0, c.jsx)(`h2`, {
                          className: `text-lg`,
                          children: `How it finished`,
                        }),
                        (0, c.jsx)(`dl`, {
                          className: `mt-4 divide-y divide-border`,
                          children: n.results.map((e) =>
                            (0, c.jsxs)(
                              `div`,
                              {
                                className: `flex flex-wrap justify-between gap-2 py-3 text-sm`,
                                children: [
                                  (0, c.jsx)(`dt`, {
                                    className: `text-muted-foreground`,
                                    children: e.label,
                                  }),
                                  (0, c.jsx)(`dd`, {
                                    className: `font-medium`,
                                    children: e.value,
                                  }),
                                ],
                              },
                              e.label,
                            ),
                          ),
                        }),
                      ],
                    }),
                ],
              }),
              (0, c.jsxs)(`aside`, {
                className: `space-y-5`,
                children: [
                  (0, c.jsxs)(`div`, {
                    className: `rounded-2xl border border-border bg-card p-7`,
                    children: [
                      (0, c.jsx)(`p`, {
                        className: `text-xs uppercase tracking-[0.18em] text-muted-foreground`,
                        children: `Dates`,
                      }),
                      (0, c.jsx)(`p`, {
                        className: `mt-2 text-xl`,
                        children: n.dates,
                      }),
                      n.status === `upcoming`
                        ? (0, c.jsx)(t, {
                            to: `/register`,
                            className: `mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90`,
                            children: `Register your team`,
                          })
                        : (0, c.jsx)(`p`, {
                            className: `mt-6 rounded-lg bg-surface px-4 py-3 text-sm text-muted-foreground`,
                            children: `This edition has wrapped up. Everything from it lives in the archive.`,
                          }),
                    ],
                  }),
                  (0, c.jsxs)(`div`, {
                    className: `rounded-2xl border border-border p-7`,
                    children: [
                      (0, c.jsx)(`p`, {
                        className: `text-xs uppercase tracking-[0.18em] text-muted-foreground`,
                        children: `Documents`,
                      }),
                      (0, c.jsxs)(`ul`, {
                        className: `mt-4 space-y-3 text-sm`,
                        children: [
                          (0, c.jsx)(`li`, {
                            children: (0, c.jsxs)(`a`, {
                              href: `#`,
                              className: `flex items-center gap-2 hover:text-accent`,
                              children: [
                                (0, c.jsx)(e, {
                                  className: `size-4 text-accent`,
                                }),
                                ` `,
                                n.rulebook,
                              ],
                            }),
                          }),
                          (0, c.jsx)(`li`, {
                            children: (0, c.jsxs)(`a`, {
                              href: `#`,
                              className: `flex items-center gap-2 hover:text-accent`,
                              children: [
                                (0, c.jsx)(s, {
                                  className: `size-4 text-accent`,
                                }),
                                ` `,
                                n.memorialGuidelines,
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, c.jsx)(t, {
                        to: `/resources`,
                        className: `mt-5 inline-block text-sm text-muted-foreground hover:text-accent`,
                        children: `All resources →`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { l as component };
