import { n as __toESM } from "../_runtime.mjs";
import { r as editions } from "./site-data-CESFzPfs.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
  t as QueryClientProvider,
} from "../_libs/react+tanstack__react-query.mjs";
import {
  a as Menu,
  i as Moon,
  r as Sun,
  t as X,
} from "../_libs/lucide-react.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import {
  A as notFound,
  c as HeadContent,
  d as Outlet,
  f as lazyRouteComponent,
  g as useRouter,
  h as Link,
  m as createRootRouteWithContext,
  p as createFileRoute,
  s as Scripts,
  u as createRouter,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Analytics } from "../_libs/vercel__analytics.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CCxMmO4B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BXh7utvc.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);
  const stack = error instanceof Error ? error.stack : void 0;
  window.__lovableReportRuntimeError?.({
    message,
    ...(stack !== void 0 && { stack }),
    filename: window.location.pathname,
  });
}
function ThemeToggle() {
  const [theme, setTheme] = (0, import_react.useState)("light");
  const [mounted, setMounted] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const stored = localStorage.getItem("mmcs-theme");
    const initial =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    setMounted(true);
  }, []);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("mmcs-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
    type: "button",
    onClick: toggle,
    "aria-label":
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
    className:
      "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:border-accent hover:text-accent",
    children:
      mounted && theme === "dark"
        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
            className: "size-4",
          })
        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
            className: "size-4",
          }),
  });
}
var nav = [
  {
    to: "/moots",
    label: "Moots",
  },
  {
    to: "/resources",
    label: "Resources",
  },
  {
    to: "/achievements",
    label: "Archive",
  },
  {
    to: "/sponsors",
    label: "Sponsors",
  },
  {
    to: "/team",
    label: "Team",
  },
  {
    to: "/gallery",
    label: "Gallery",
  },
  {
    to: "/contact",
    label: "Contact",
  },
];
function SiteHeader() {
  const [open, setOpen] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
    className:
      "sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "container-page flex h-16 items-center justify-between gap-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
            to: "/",
            className: "flex items-center gap-2.5",
            onClick: () => setOpen(false),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className:
                  "grid size-8 place-items-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground",
                children: "M",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                className:
                  "hidden text-sm font-semibold leading-tight sm:block",
                children: [
                  "Meridian Moot Court Society",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "block text-xs font-normal text-muted-foreground",
                    children: "Ashgrove National Law University",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
            className: "hidden items-center gap-1 lg:flex",
            children: nav.map((item) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                Link,
                {
                  to: item.to,
                  activeProps: { className: "text-accent" },
                  className:
                    "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                  children: item.label,
                },
                item.to,
              ),
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
                to: "/register",
                className:
                  "hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 sm:inline-flex",
                children: "Register",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "button",
                "aria-label": "Menu",
                onClick: () => setOpen((v) => !v),
                className:
                  "inline-flex size-9 items-center justify-center rounded-full border border-border lg:hidden",
                children: open
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
                      className: "size-4",
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
                      className: "size-4",
                    }),
              }),
            ],
          }),
        ],
      }),
      open &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "border-t border-border bg-background lg:hidden",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
            className: "container-page flex flex-col py-2",
            children: nav.map((item) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                Link,
                {
                  to: item.to,
                  onClick: () => setOpen(false),
                  className:
                    "rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground",
                  children: item.label,
                },
                item.to,
              ),
            ),
          }),
        }),
    ],
  });
}
function SiteFooter() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
    className: "mt-24 border-t border-border bg-surface",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "container-page grid gap-10 py-14 md:grid-cols-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                className: "text-lg",
                children: "Meridian Moot Court Society",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "mt-2 max-w-xs text-sm text-muted-foreground",
                children:
                  "The moot court and dispute resolution committee of Ashgrove National Law University. Since 2016.",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "text-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "font-semibold",
                children: "Find your way around",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                className: "mt-3 space-y-2 text-muted-foreground",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Link,
                      {
                        to: "/moots",
                        className: "hover:text-accent",
                        children: "Our moots",
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Link,
                      {
                        to: "/resources",
                        className: "hover:text-accent",
                        children: "Rulebook & resources",
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Link,
                      {
                        to: "/register",
                        className: "hover:text-accent",
                        children: "Register a team",
                      },
                    ),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      Link,
                      {
                        to: "/contact",
                        className: "hover:text-accent",
                        children: "Say hello",
                      },
                    ),
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "text-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "font-semibold",
                children: "Get in touch",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                className: "mt-3 text-muted-foreground",
                children: [
                  "meridian@ashgrovenlu.edu",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                  "Ashgrove National Law University, Ashgrove",
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "border-t border-border",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "container-page flex flex-wrap justify-between gap-3 py-5 text-xs text-muted-foreground",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
              children: [
                "© ",
                /* @__PURE__ */ new Date().getFullYear(),
                " Meridian Moot Court Society. Student-run.",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              children:
                "This website is informational only and does not constitute advertising or solicitation.",
            }),
          ],
        }),
      }),
    ],
  });
}
function DisclaimerBanner() {
  const [show, setShow] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!localStorage.getItem("mmcs-disclaimer-ack")) setShow(true);
  }, []);
  if (!show) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "container-page flex flex-wrap items-center gap-4 py-3 text-xs leading-relaxed text-muted-foreground",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "min-w-[16rem] flex-1",
          children:
            "A quick note, as required by the Bar Council of India: nothing on this website is advertising, soliciting or an invitation for legal work. It is a student society page, shared purely for information about our moots and activities.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
          type: "button",
          onClick: () => {
            localStorage.setItem("mmcs-disclaimer-ack", "1");
            setShow(false);
          },
          className:
            "inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-medium text-foreground transition-colors hover:border-accent hover:text-accent",
          children: [
            "Got it ",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
              className: "size-3",
            }),
          ],
        }),
      ],
    }),
  });
}
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-7xl font-bold text-foreground",
          children: "404",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mt-4 text-xl font-semibold text-foreground",
          children: "Page not found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children:
            "The page you're looking for doesn't exist or has been moved.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            children: "Go home",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  (0, import_react.useEffect)(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-xl font-semibold tracking-tight text-foreground",
          children: "This page didn't load",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children:
            "Something went wrong on our end. You can try refreshing or head back home.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-wrap justify-center gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
              children: "Try again",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
              children: "Go home",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$10 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: "Meridian Moot Court Society — Ashgrove NLU" },
      {
        name: "description",
        content:
          "The moot court and dispute resolution committee of Ashgrove National Law University.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: styles_default,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap",
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "en",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analytics, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {}),
        ],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$10.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
    client: queryClient,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex min-h-screen flex-col",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
            className: "flex-1",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerBanner, {}),
    ],
  });
}
var $$splitComponentImporter$9 = () => import("./routes-BKxseAUM.mjs");
var Route$9 = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Meridian Moot Court Society — Ashgrove National Law University",
      },
      {
        name: "description",
        content:
          "Advocacy, argument and excellence since 2016. The moot court and dispute resolution committee of Ashgrove National Law University.",
      },
      {
        property: "og:title",
        content:
          "Meridian Moot Court Society — Ashgrove National Law University",
      },
      {
        property: "og:description",
        content:
          "Home of the Meridian National Arbitration Moot. Registrations open for the 5th edition, November 2026.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component"),
});
var $$splitComponentImporter$8 = () => import("./achievements-DT87qmjE.mjs");
var Route$8 = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements & Results Archive — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "A permanent record of Meridian results: winners, best memorials and best speakers, edition by edition, plus our results at outside moots.",
      },
      {
        property: "og:title",
        content: "Achievements & Results Archive — Meridian",
      },
      {
        property: "og:description",
        content:
          "Winners, memorials and speakers, kept year by year since 2016.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component"),
});
var $$splitComponentImporter$7 = () => import("./contact-BKyGc71d.mjs");
var Route$7 = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Email the Meridian Moot Court Society at Ashgrove National Law University about moots, sponsorship or joining the committee.",
      },
      {
        property: "og:title",
        content: "Contact — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "One email address, and we actually reply.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
});
var $$splitComponentImporter$6 = () => import("./gallery-CTBA5rYS.mjs");
var Route$6 = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery & Alumni — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Photographs from past editions of the Meridian National Arbitration Moot, and the alumni who built the society.",
      },
      {
        property: "og:title",
        content: "Gallery & Alumni — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "Ten years of rounds, finals and the people behind them.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
});
var $$splitComponentImporter$5 = () => import("./register-G-AOfCLj.mjs");
var Route$5 = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register a Team — Meridian National Arbitration Moot 2026" },
      {
        name: "description",
        content:
          "Register your team for the 5th Meridian National Arbitration Moot, November 2026. Teams of three, open to law students nationwide.",
      },
      {
        property: "og:title",
        content: "Register a Team — Meridian National Arbitration Moot 2026",
      },
      {
        property: "og:description",
        content:
          "Team details, institution and category — takes about three minutes.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
});
var $$splitComponentImporter$4 = () => import("./resources-CjcjZtno.mjs");
var Route$4 = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Rulebook & Resources — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Rulebooks, memorial guidelines, moot problems and clarifications, grouped by competition and edition.",
      },
      {
        property: "og:title",
        content: "Rulebook & Resources — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content:
          "Everything you need to prepare, grouped by edition so nothing is buried.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
});
var $$splitComponentImporter$3 = () => import("./sponsors-wHsDjoRR.mjs");
var Route$3 = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors & Knowledge Partners — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "The firms and chambers who back the Meridian National Arbitration Moot as title, knowledge and associate partners.",
      },
      {
        property: "og:title",
        content: "Sponsors & Knowledge Partners — Meridian",
      },
      {
        property: "og:description",
        content:
          "Partner with a national moot that reaches 40+ law schools each year.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
});
var $$splitComponentImporter$2 = () => import("./team-re54782u.mjs");
var Route$2 = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Executive Committee — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "Meet the students running Meridian this year — convenor, vice convenor, treasurer, editorial, training and outreach.",
      },
      {
        property: "og:title",
        content: "Executive Committee — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content: "The 2026 committee, and how to reach any of us.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
});
var $$splitComponentImporter$1 = () => import("./moots.index-BujPyfAs.mjs");
var Route$1 = createFileRoute("/moots/")({
  head: () => ({
    meta: [
      { title: "Our Moots — Meridian Moot Court Society" },
      {
        name: "description",
        content:
          "The Meridian National Arbitration Moot, edition by edition — themes, dates, eligibility and registration.",
      },
      {
        property: "og:title",
        content: "Our Moots — Meridian Moot Court Society",
      },
      {
        property: "og:description",
        content:
          "Every edition of the Meridian National Arbitration Moot, past and upcoming.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./moots._slug-CgX2guaa.mjs");
var Route = createFileRoute("/moots/$slug")({
  loader: ({ params }) => {
    const edition = editions.find((e) => e.slug === params.slug);
    if (!edition) throw notFound();
    return { edition };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [
          { title: "Edition not found — Meridian Moot Court Society" },
          {
            name: "robots",
            content: "noindex",
          },
        ],
      };
    const { edition } = loaderData;
    const title = `${edition.edition} ${edition.title} (${edition.year})`;
    return {
      meta: [
        { title: `${title} — Meridian Moot Court Society` },
        {
          name: "description",
          content: `${edition.theme}. ${edition.dates}.`,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: `${edition.theme}. ${edition.dates}.`,
        },
      ],
    };
  },
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
var IndexRoute = Route$9.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$10,
});
var AchievementsRoute = Route$8.update({
  id: "/achievements",
  path: "/achievements",
  getParentRoute: () => Route$10,
});
var ContactRoute = Route$7.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$10,
});
var GalleryRoute = Route$6.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$10,
});
var RegisterRoute = Route$5.update({
  id: "/register",
  path: "/register",
  getParentRoute: () => Route$10,
});
var ResourcesRoute = Route$4.update({
  id: "/resources",
  path: "/resources",
  getParentRoute: () => Route$10,
});
var SponsorsRoute = Route$3.update({
  id: "/sponsors",
  path: "/sponsors",
  getParentRoute: () => Route$10,
});
var TeamRoute = Route$2.update({
  id: "/team",
  path: "/team",
  getParentRoute: () => Route$10,
});
var MootsIndexRoute = Route$1.update({
  id: "/moots/",
  path: "/moots/",
  getParentRoute: () => Route$10,
});
var rootRouteChildren = {
  IndexRoute,
  AchievementsRoute,
  ContactRoute,
  GalleryRoute,
  RegisterRoute,
  ResourcesRoute,
  SponsorsRoute,
  TeamRoute,
  MootsSlugRoute: Route.update({
    id: "/moots/$slug",
    path: "/moots/$slug",
    getParentRoute: () => Route$10,
  }),
  MootsIndexRoute,
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({
  getRouter: () => getRouter,
});
var getRouter = () => {
  const queryClient = new QueryClient();
  return createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { Route as n, router_exports as t };
