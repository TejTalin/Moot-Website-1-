import { n as committee } from "./site-data-CESFzPfs.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-re54782u.js
var import_jsx_runtime = require_jsx_runtime();
function Team() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "2026 Committee",
          title: "The people running Meridian",
          intro:
            "Every role is held by a student, and the whole committee changes hands each year. If you're on campus and want in, come to a Wednesday session and say hello.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "container-page py-16",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
            children: committee.map((m) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                "article",
                {
                  className:
                    "overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-accent",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "grid aspect-[4/3] place-items-center bg-surface",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "span",
                        {
                          className:
                            "font-display text-5xl text-muted-foreground/50",
                          children: m.name
                            .split(" ")
                            .map((p) => p[0])
                            .join(""),
                        },
                      ),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "p-6",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "text-xs uppercase tracking-[0.16em] text-accent",
                          children: m.role,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                          className: "mt-2 text-xl",
                          children: m.name,
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "mt-2 text-sm text-muted-foreground",
                          children: m.bio,
                        }),
                      ],
                    }),
                  ],
                },
                m.name,
              ),
            ),
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Team as component };
