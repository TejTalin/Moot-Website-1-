import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as LivingBackground } from "./LivingBackground-B4VGqqmr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PageHeader-CFCFHyxY.js
var import_jsx_runtime = require_jsx_runtime();
function PageHeader({ eyebrow, title, intro }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    className: "relative isolate overflow-hidden border-b border-border",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LivingBackground, {
        variant: "subtle",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "container-page py-20 md:py-28",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className:
              "text-xs font-semibold uppercase tracking-[0.22em] text-accent",
            children: eyebrow,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
            className: "mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl",
            children: title,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className:
              "mt-5 max-w-2xl text-base text-muted-foreground md:text-lg",
            children: intro,
          }),
        ],
      }),
    ],
  });
}
//#endregion
export { PageHeader as t };
