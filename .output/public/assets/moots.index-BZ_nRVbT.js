import { t as e } from "./arrow-right-D32GvxT3.js";
import { c as t, i as n, l as r } from "./index-CD_uPSIO.js";
import { t as i } from "./PageHeader-BF25WZkF.js";
var a = r();
function o() {
  let e = n.filter((e) => e.status === `upcoming`),
    t = n.filter((e) => e.status === `past`);
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(i, {
        eyebrow: `Competitions`,
        title: `Our moots`,
        intro: `One flagship competition we host every November, plus the moots we travel for. Each edition keeps its own page, so nothing gets lost when the committee changes.`,
      }),
      (0, a.jsxs)(`section`, {
        className: `container-page py-16`,
        children: [
          (0, a.jsx)(`h2`, {
            className: `text-sm font-semibold uppercase tracking-[0.18em] text-accent`,
            children: `Upcoming`,
          }),
          (0, a.jsx)(`div`, {
            className: `mt-6 space-y-5`,
            children: e.map((e) =>
              (0, a.jsx)(
                s,
                {
                  slug: e.slug,
                  title: `${e.edition} · ${e.title}`,
                  theme: e.theme,
                  dates: e.dates,
                  blurb: e.blurb,
                  featured: !0,
                },
                e.slug,
              ),
            ),
          }),
          (0, a.jsx)(`h2`, {
            className: `mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground`,
            children: `Past editions`,
          }),
          (0, a.jsx)(`div`, {
            className: `mt-6 grid gap-5 md:grid-cols-2`,
            children: t.map((e) =>
              (0, a.jsx)(
                s,
                {
                  slug: e.slug,
                  title: `${e.edition} · ${e.title}`,
                  theme: e.theme,
                  dates: e.dates,
                  blurb: e.blurb,
                },
                e.slug,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function s({
  slug: n,
  title: r,
  theme: i,
  dates: o,
  blurb: s,
  featured: c = !1,
}) {
  return (0, a.jsxs)(t, {
    to: `/moots/$slug`,
    params: { slug: n },
    className: `block rounded-2xl border border-border p-8 transition-colors hover:border-accent ${c ? `bg-card` : `bg-surface`}`,
    children: [
      (0, a.jsx)(`p`, {
        className: `text-xs uppercase tracking-[0.18em] text-muted-foreground`,
        children: o,
      }),
      (0, a.jsx)(`h3`, {
        className: c ? `mt-3 text-3xl` : `mt-3 text-xl`,
        children: r,
      }),
      (0, a.jsx)(`p`, { className: `mt-2 text-base text-accent`, children: i }),
      (0, a.jsx)(`p`, {
        className: `mt-4 max-w-2xl text-sm text-muted-foreground`,
        children: s,
      }),
      (0, a.jsxs)(`span`, {
        className: `mt-6 inline-flex items-center gap-2 text-sm font-medium`,
        children: [`Open edition `, (0, a.jsx)(e, { className: `size-4` })],
      }),
    ],
  });
}
export { o as component };
