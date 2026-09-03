import { r as editions } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import { c as FileText } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resources-CjcjZtno.js
var import_jsx_runtime = require_jsx_runtime();
var extras = ["Moot Problem", "Clarifications", "Scoring Sheet"];
function Resources() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Documents",
          title: "Rulebook & resources",
          intro:
            "Everything you need to prepare, grouped by edition. If something you need is missing, email us and we'll send it the same day.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "container-page space-y-10 py-16",
          children: editions.map((e) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "div",
              {
                className: "rounded-2xl border border-border bg-surface p-8",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "flex flex-wrap items-baseline justify-between gap-3",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
                        className: "text-2xl",
                        children: [e.edition, " · ", e.title],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "text-sm text-muted-foreground",
                        children: e.year,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-2 text-sm text-accent",
                    children: e.theme,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
                    className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
                    children: [
                      e.rulebook,
                      e.memorialGuidelines,
                      ...extras.map(
                        (x) => `MNAM-${e.year}-${x.replace(/\s/g, "-")}.pdf`,
                      ),
                    ].map((doc) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "li",
                        {
                          children: /* @__PURE__ */ (0,
                          import_jsx_runtime.jsxs)("a", {
                            href: "#",
                            className:
                              "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-accent hover:text-accent",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                FileText,
                                { className: "size-4 shrink-0 text-accent" },
                              ),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                "span",
                                {
                                  className: "truncate",
                                  children: doc,
                                },
                              ),
                            ],
                          }),
                        },
                        doc,
                      ),
                    ),
                  }),
                ],
              },
              e.slug,
            ),
          ),
        }),
      ],
    },
  );
}
//#endregion
export { Resources as component };
