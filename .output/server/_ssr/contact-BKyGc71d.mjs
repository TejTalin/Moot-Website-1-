import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import { o as MapPin, s as Mail } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BKyGc71d.js
var import_jsx_runtime = require_jsx_runtime();
function Contact() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "Contact",
          title: "Say hello",
          intro:
            "One inbox, checked every day by a real student. Whether it's a registration question or a sponsorship conversation, write to us.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "container-page py-16",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "grid gap-6 md:grid-cols-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "rounded-2xl border border-border bg-card p-8",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                    className: "size-5 text-accent",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    className: "mt-4 text-2xl",
                    children: "meridian@ashgrovenlu.edu",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "mt-3 text-sm text-muted-foreground",
                    children:
                      "Registration, rulebook queries, sponsorship, or just curious about mooting — same address for all of it.",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "rounded-2xl border border-border bg-surface p-8",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
                    className: "size-5 text-accent",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    className: "mt-4 text-2xl",
                    children: "Find us on campus",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                    className: "mt-3 text-sm text-muted-foreground",
                    children: [
                      "Moot Court Hall, Academic Block B",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
                      "Ashgrove National Law University, Ashgrove",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "mt-6 flex gap-4 text-sm",
                    children: ["Instagram", "LinkedIn", "X"].map((s) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "a",
                        {
                          href: "#",
                          className: "text-muted-foreground hover:text-accent",
                          children: s,
                        },
                        s,
                      ),
                    ),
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
export { Contact as component };
