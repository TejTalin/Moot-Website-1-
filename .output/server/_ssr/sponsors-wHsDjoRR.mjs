import { a as sponsors } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sponsors-wHsDjoRR.js
var import_jsx_runtime = require_jsx_runtime();
function Sponsors() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Partnerships",
          title: "Sponsors & knowledge partners",
          intro:
            "Our partners make the flagship moot possible — problem review, judging panels, prizes and the small things that make forty visiting teams feel welcome.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page py-16",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "grid gap-4 sm:grid-cols-3",
              children: [
                ["40+", "law schools reached each year"],
                ["126", "students through our training rounds"],
                ["10", "years of the society"],
              ].map(([n, label]) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    className:
                      "rounded-2xl border border-border bg-surface p-7",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "font-display text-4xl text-accent",
                        children: n,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "mt-2 text-sm text-muted-foreground",
                        children: label,
                      }),
                    ],
                  },
                  label,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "mt-16 space-y-12",
              children: sponsors.map((tier) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "div",
                  {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "text-2xl",
                            children: tier.tier,
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className: "text-sm text-muted-foreground",
                            children: tier.note,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: `mt-6 grid gap-4 ${tier.names.length === 1 ? "sm:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`,
                        children: tier.names.map((name) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            "div",
                            {
                              className: `flex items-center justify-center rounded-2xl border border-border bg-card text-center transition-colors hover:border-accent ${tier.names.length === 1 ? "px-8 py-16" : "px-6 py-12"}`,
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime.jsx)("span", {
                                className: `font-display tracking-tight ${tier.names.length === 1 ? "text-3xl md:text-4xl" : "text-xl"}`,
                                children: name,
                              }),
                            },
                            name,
                          ),
                        ),
                      }),
                    ],
                  },
                  tier.tier,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "mt-16 rounded-2xl border border-border bg-primary p-10 text-primary-foreground",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className: "text-3xl",
                  children: "Want to partner with us for 2026?",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-3 max-w-2xl text-sm opacity-80",
                  children:
                    "We'll send you a short deck with tiers, reach and exactly where your name shows up. No long forms, and a real student on the other end of the email.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                  to: "/contact",
                  className:
                    "mt-7 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90",
                  children: "Ask for the deck",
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
export { Sponsors as component };
