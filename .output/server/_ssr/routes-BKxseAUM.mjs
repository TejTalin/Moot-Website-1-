import { r as editions } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as LivingBackground } from "./LivingBackground-B4VGqqmr.mjs";
import {
  d as CalendarDays,
  f as ArrowRight,
  n as Trophy,
} from "../_libs/lucide-react.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BKxseAUM.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
  const flagship = editions[0];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "relative isolate overflow-hidden",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LivingBackground, {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "container-page py-24 md:py-36",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "text-xs font-semibold uppercase tracking-[0.22em] text-accent",
                  children: "Ashgrove National Law University",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                  className:
                    "mt-5 max-w-4xl text-5xl leading-[0.98] md:text-7xl lg:text-8xl",
                  children: "Meridian Moot Court Society",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "mt-6 max-w-xl text-lg text-muted-foreground md:text-xl",
                  children: "Advocacy, argument, and excellence since 2016.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "mt-10 flex flex-wrap items-center gap-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                      to: "/moots",
                      className:
                        "inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90",
                      children: [
                        "See our moots ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          ArrowRight,
                          { className: "size-4" },
                        ),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                      to: "/register",
                      className:
                        "inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent",
                      children: "Register a team",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "container-page grid gap-5 py-4 md:grid-cols-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
              className: "rounded-2xl border border-border bg-card p-8",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className:
                    "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
                      className: "size-4",
                    }),
                    " Registrations open",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className: "mt-4 text-2xl",
                  children: "5th Meridian National Arbitration Moot, 2026",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                  className: "mt-3 text-sm text-muted-foreground",
                  children: [
                    flagship.theme,
                    " · ",
                    flagship.dates,
                    ". Open to law students across the country.",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                  to: "/moots/$slug",
                  params: { slug: flagship.slug },
                  className:
                    "mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent",
                  children: [
                    "Read the details ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                      className: "size-4",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
              className:
                "rounded-2xl border border-border bg-primary p-8 text-primary-foreground",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className:
                    "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] opacity-80",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
                      className: "size-4",
                    }),
                    " Recent result",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className: "mt-4 text-2xl",
                  children:
                    "Semi-Finalists — Justice Kavanagh Memorial Moot, 2025",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-3 text-sm opacity-80",
                  children:
                    "Our team argued through four rounds and came home with a lot of notes, a lot of pride, and a plan for next year.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                  to: "/achievements",
                  className:
                    "mt-6 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4",
                  children: [
                    "See the full archive ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                      className: "size-4",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "container-page py-24",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-12 md:grid-cols-[1fr_1.2fr]",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-xs font-semibold uppercase tracking-[0.22em] text-accent",
                    children: "About the society",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    className: "mt-4 text-3xl md:text-4xl",
                    children:
                      "Started by students who wanted somewhere to practise.",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "space-y-5 text-base leading-relaxed text-muted-foreground",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "In 2016, a group of final-year students at Ashgrove NLU kept booking the same empty classroom to run practice rounds for each other. There was no coaching, no archive of old problems, and no one to tell them whether an argument landed. So they built one — a proper home for moot training on campus.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    children:
                      "Ten years on, Meridian runs its own national competition, the Meridian National Arbitration Moot, and sends teams to moots across the country. We train first-years from scratch every August, keep every problem and memorial we have ever written, and hand the whole thing over to the next committee each year.",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "text-foreground",
                    children:
                      "If you are a student here and want to try mooting, you do not need experience. Just turn up.",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Home as component };
