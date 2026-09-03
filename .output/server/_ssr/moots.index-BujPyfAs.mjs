import { r as editions } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import { f as ArrowRight } from "../_libs/lucide-react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots.index-BujPyfAs.js
var import_jsx_runtime = require_jsx_runtime();
function MootsIndex() {
  const upcoming = editions.filter((e) => e.status === "upcoming");
  const past = editions.filter((e) => e.status === "past");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Competitions",
          title: "Our moots",
          intro:
            "One flagship competition we host every November, plus the moots we travel for. Each edition keeps its own page, so nothing gets lost when the committee changes.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page py-16",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              className:
                "text-sm font-semibold uppercase tracking-[0.18em] text-accent",
              children: "Upcoming",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-6 space-y-5",
              children: upcoming.map((e) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  EditionCard,
                  {
                    slug: e.slug,
                    title: `${e.edition} · ${e.title}`,
                    theme: e.theme,
                    dates: e.dates,
                    blurb: e.blurb,
                    featured: true,
                  },
                  e.slug,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              className:
                "mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground",
              children: "Past editions",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-6 grid gap-5 md:grid-cols-2",
              children: past.map((e) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  EditionCard,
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
    },
  );
}
function EditionCard({ slug, title, theme, dates, blurb, featured = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
    to: "/moots/$slug",
    params: { slug },
    className: `block rounded-2xl border border-border p-8 transition-colors hover:border-accent ${featured ? "bg-card" : "bg-surface"}`,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "text-xs uppercase tracking-[0.18em] text-muted-foreground",
        children: dates,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
        className: featured ? "mt-3 text-3xl" : "mt-3 text-xl",
        children: title,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "mt-2 text-base text-accent",
        children: theme,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
        className: "mt-4 max-w-2xl text-sm text-muted-foreground",
        children: blurb,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
        className: "mt-6 inline-flex items-center gap-2 text-sm font-medium",
        children: [
          "Open edition ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
            className: "size-4",
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { MootsIndex as component };
