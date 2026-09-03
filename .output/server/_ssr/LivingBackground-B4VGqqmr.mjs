import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LivingBackground-B4VGqqmr.js
var import_jsx_runtime = require_jsx_runtime();
function LivingBackground({ variant = "full" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    "aria-hidden": "true",
    className: `pointer-events-none absolute inset-0 -z-10 overflow-hidden ${variant === "full" ? "opacity-100" : "opacity-60"}`,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mesh-blob",
        style: {
          background: "var(--mist-1)",
          width: "46rem",
          height: "46rem",
          top: "-14rem",
          left: "-10rem",
          animation: "drift-a 34s ease-in-out infinite",
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mesh-blob",
        style: {
          background: "var(--mist-2)",
          width: "34rem",
          height: "34rem",
          top: "4rem",
          right: "-8rem",
          animation: "drift-b 46s ease-in-out infinite",
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mesh-blob",
        style: {
          background: "var(--mist-3)",
          width: "40rem",
          height: "40rem",
          bottom: "-18rem",
          left: "30%",
          animation: "drift-c 58s ease-in-out infinite",
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "rule-grid absolute inset-0 opacity-40",
      }),
    ],
  });
}
//#endregion
export { LivingBackground as t };
