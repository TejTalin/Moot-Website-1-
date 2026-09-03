import { l as e, r as t } from "./index-CD_uPSIO.js";
import { t as n } from "./PageHeader-BF25WZkF.js";
var r = e();
function i() {
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(n, {
        eyebrow: `2026 Committee`,
        title: `The people running Meridian`,
        intro: `Every role is held by a student, and the whole committee changes hands each year. If you're on campus and want in, come to a Wednesday session and say hello.`,
      }),
      (0, r.jsx)(`section`, {
        className: `container-page py-16`,
        children: (0, r.jsx)(`div`, {
          className: `grid gap-6 sm:grid-cols-2 lg:grid-cols-3`,
          children: t.map((e) =>
            (0, r.jsxs)(
              `article`,
              {
                className: `overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent`,
                children: [
                  (0, r.jsx)(`div`, {
                    className: `grid aspect-[4/3] place-items-center bg-surface`,
                    children: (0, r.jsx)(`span`, {
                      className: `font-display text-5xl text-muted-foreground/50`,
                      children: e.name
                        .split(` `)
                        .map((e) => e[0])
                        .join(``),
                    }),
                  }),
                  (0, r.jsxs)(`div`, {
                    className: `p-6`,
                    children: [
                      (0, r.jsx)(`p`, {
                        className: `text-xs uppercase tracking-[0.16em] text-accent`,
                        children: e.role,
                      }),
                      (0, r.jsx)(`h2`, {
                        className: `mt-2 text-xl`,
                        children: e.name,
                      }),
                      (0, r.jsx)(`p`, {
                        className: `mt-2 text-sm text-muted-foreground`,
                        children: e.bio,
                      }),
                    ],
                  }),
                ],
              },
              e.name,
            ),
          ),
        }),
      }),
    ],
  });
}
export { i as component };
