import { i as externalResults, r as editions } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/achievements-DT87qmjE.js
var import_jsx_runtime = require_jsx_runtime();
function Achievements() {
  const past = editions.filter((e) => e.results);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Archive",
          title: "Achievements & results",
          intro:
            "We keep everything. Every edition we've hosted, every result we've brought home, in one place — so the next committee never starts from a blank page.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page py-16",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              className:
                "text-sm font-semibold uppercase tracking-[0.18em] text-accent",
              children: "Meridian National Arbitration Moot",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "mt-6 overflow-hidden rounded-2xl border border-border",
              children: past.map((e) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    className:
                      "border-b border-border last:border-0 bg-card p-7",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "flex flex-wrap items-baseline justify-between gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
                            className: "text-xl",
                            children: [e.edition, " (", e.year, ")"],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className: "text-sm text-muted-foreground",
                            children: e.theme,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
                        className:
                          "mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
                        children: e.results?.map((r) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "div",
                            {
                              className: "rounded-xl bg-surface p-4",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "dt",
                                  {
                                    className:
                                      "text-xs uppercase tracking-[0.14em] text-muted-foreground",
                                    children: r.label,
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "dd",
                                  {
                                    className: "mt-1.5 text-sm font-medium",
                                    children: r.value,
                                  },
                                ),
                              ],
                            },
                            r.label,
                          ),
                        ),
                      }),
                    ],
                  },
                  e.slug,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
              className:
                "mt-16 text-sm font-semibold uppercase tracking-[0.18em] text-accent",
              children: "Out on the circuit",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-6 space-y-6",
              children: externalResults.map((group) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    className:
                      "grid gap-4 border-t border-border pt-6 md:grid-cols-[8rem_1fr]",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "font-display text-2xl text-muted-foreground",
                        children: group.year,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                        className: "space-y-2",
                        children: group.entries.map((entry) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            "li",
                            {
                              className: "text-base",
                              children: entry,
                            },
                            entry,
                          ),
                        ),
                      }),
                    ],
                  },
                  group.year,
                ),
              ),
            }),
          ],
        }),
      ],
    },
  );
}
//#endregion
export { Achievements as component };
