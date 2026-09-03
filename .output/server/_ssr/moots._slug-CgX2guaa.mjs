import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import {
  c as FileText,
  l as Download,
  p as ArrowLeft,
} from "../_libs/lucide-react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-CCxMmO4B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/moots._slug-CgX2guaa.js
var import_jsx_runtime = require_jsx_runtime();
function EditionPage() {
  const { edition } = Route.useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: `${edition.edition} · ${edition.year}`,
          title: edition.title,
          intro: edition.theme,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page py-16",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
              to: "/moots",
              className:
                "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                  className: "size-4",
                }),
                " All editions",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "space-y-8",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "text-lg leading-relaxed text-muted-foreground",
                      children: edition.blurb,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className:
                        "rounded-2xl border border-border bg-surface p-7",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                          className: "text-lg",
                          children: "Who can take part",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "mt-3 text-sm leading-relaxed text-muted-foreground",
                          children: edition.eligibility,
                        }),
                      ],
                    }),
                    edition.results &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "rounded-2xl border border-border bg-card p-7",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                            className: "text-lg",
                            children: "How it finished",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
                            className: "mt-4 divide-y divide-border",
                            children: edition.results.map((r) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "div",
                                {
                                  className:
                                    "flex flex-wrap justify-between gap-2 py-3 text-sm",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "dt",
                                      {
                                        className: "text-muted-foreground",
                                        children: r.label,
                                      },
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                      "dd",
                                      {
                                        className: "font-medium",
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
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
                  className: "space-y-5",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "rounded-2xl border border-border bg-card p-7",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "text-xs uppercase tracking-[0.18em] text-muted-foreground",
                          children: "Dates",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "mt-2 text-xl",
                          children: edition.dates,
                        }),
                        edition.status === "upcoming"
                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                              to: "/register",
                              className:
                                "mt-6 inline-flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90",
                              children: "Register your team",
                            })
                          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className:
                                "mt-6 rounded-lg bg-surface px-4 py-3 text-sm text-muted-foreground",
                              children:
                                "This edition has wrapped up. Everything from it lives in the archive.",
                            }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "rounded-2xl border border-border p-7",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "text-xs uppercase tracking-[0.18em] text-muted-foreground",
                          children: "Documents",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                          className: "mt-4 space-y-3 text-sm",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime.jsxs)("a", {
                                href: "#",
                                className:
                                  "flex items-center gap-2 hover:text-accent",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    FileText,
                                    { className: "size-4 text-accent" },
                                  ),
                                  " ",
                                  edition.rulebook,
                                ],
                              }),
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                              children: /* @__PURE__ */ (0,
                              import_jsx_runtime.jsxs)("a", {
                                href: "#",
                                className:
                                  "flex items-center gap-2 hover:text-accent",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    Download,
                                    { className: "size-4 text-accent" },
                                  ),
                                  " ",
                                  edition.memorialGuidelines,
                                ],
                              }),
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                          to: "/resources",
                          className:
                            "mt-5 inline-block text-sm text-muted-foreground hover:text-accent",
                          children: "All resources →",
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
    },
  );
}
//#endregion
export { EditionPage as component };
