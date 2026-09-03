import { l as e, s as t } from "./index-CD_uPSIO.js";
import { t as n } from "./PageHeader-BF25WZkF.js";
var r = t(`mail`, [
    [`path`, { d: `m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`, key: `132q7q` }],
    [
      `rect`,
      { x: `2`, y: `4`, width: `20`, height: `16`, rx: `2`, key: `izxlao` },
    ],
  ]),
  i = t(`map-pin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  a = e();
function o() {
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(n, {
        eyebrow: `Contact`,
        title: `Say hello`,
        intro: `One inbox, checked every day by a real student. Whether it's a registration question or a sponsorship conversation, write to us.`,
      }),
      (0, a.jsx)(`section`, {
        className: `container-page py-16`,
        children: (0, a.jsxs)(`div`, {
          className: `grid gap-6 md:grid-cols-2`,
          children: [
            (0, a.jsxs)(`div`, {
              className: `rounded-2xl border border-border bg-card p-8`,
              children: [
                (0, a.jsx)(r, { className: `size-5 text-accent` }),
                (0, a.jsx)(`h2`, {
                  className: `mt-4 text-2xl`,
                  children: `meridian@ashgrovenlu.edu`,
                }),
                (0, a.jsx)(`p`, {
                  className: `mt-3 text-sm text-muted-foreground`,
                  children: `Registration, rulebook queries, sponsorship, or just curious about mooting — same address for all of it.`,
                }),
              ],
            }),
            (0, a.jsxs)(`div`, {
              className: `rounded-2xl border border-border bg-surface p-8`,
              children: [
                (0, a.jsx)(i, { className: `size-5 text-accent` }),
                (0, a.jsx)(`h2`, {
                  className: `mt-4 text-2xl`,
                  children: `Find us on campus`,
                }),
                (0, a.jsxs)(`p`, {
                  className: `mt-3 text-sm text-muted-foreground`,
                  children: [
                    `Moot Court Hall, Academic Block B`,
                    (0, a.jsx)(`br`, {}),
                    `Ashgrove National Law University, Ashgrove`,
                  ],
                }),
                (0, a.jsx)(`div`, {
                  className: `mt-6 flex gap-4 text-sm`,
                  children: [`Instagram`, `LinkedIn`, `X`].map((e) =>
                    (0, a.jsx)(
                      `a`,
                      {
                        href: `#`,
                        className: `text-muted-foreground hover:text-accent`,
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
export { o as component };
