import { t as alumni } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-CTBA5rYS.js
var import_jsx_runtime = require_jsx_runtime();
var moments = [
  {
    caption: "Final round, 4th edition",
    year: "2025",
  },
  {
    caption: "Researcher's test, morning of day one",
    year: "2025",
  },
  {
    caption: "Prize night at the old auditorium",
    year: "2025",
  },
  {
    caption: "Opening ceremony, 3rd edition",
    year: "2024",
  },
  {
    caption: "Practice rounds with first-years",
    year: "2024",
  },
  {
    caption: "Memorial exchange, day two",
    year: "2024",
  },
  {
    caption: "Committee handover",
    year: "2023",
  },
  {
    caption: "Our first fully national edition",
    year: "2023",
  },
];
function Gallery() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Gallery & Alumni",
          title: "Ten years, in pictures",
          intro:
            "Rounds, finals, late-night memorial edits and the handovers in between. We add to this after every edition.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page py-16",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
              children: moments.map((m, i) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "figure",
                  {
                    className: `overflow-hidden rounded-2xl border border-border bg-surface ${i % 5 === 0 ? "sm:col-span-2" : ""}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "grid aspect-[4/3] place-items-center",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "span",
                          {
                            className:
                              "font-display text-3xl text-muted-foreground/40",
                            children: m.year,
                          },
                        ),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "figcaption",
                        {
                          className:
                            "border-t border-border bg-card px-4 py-3 text-sm text-muted-foreground",
                          children: m.caption,
                        },
                      ),
                    ],
                  },
                  m.caption,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-20",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className:
                    "text-sm font-semibold uppercase tracking-[0.18em] text-accent",
                  children: "Alumni",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-3 max-w-2xl text-muted-foreground",
                  children:
                    "The people who set this up and kept it going. Many still judge our practice rounds — usually over a video call, usually at short notice.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                  children: alumni.map((a) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "div",
                      {
                        className:
                          "rounded-2xl border border-border bg-card p-6",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-lg font-semibold",
                            children: a.name,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className:
                              "mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground",
                            children: a.year,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "mt-3 text-sm text-muted-foreground",
                            children: a.now,
                          }),
                        ],
                      },
                      a.name,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    },
  );
}
//#endregion
export { Gallery as component };
