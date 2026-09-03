import { l as e } from "./index-CD_uPSIO.js";
var t = e();
function n({ variant: e = `full` }) {
  return (0, t.jsxs)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-none absolute inset-0 -z-10 overflow-hidden ${e === `full` ? `opacity-100` : `opacity-60`}`,
    children: [
      (0, t.jsx)(`div`, {
        className: `mesh-blob`,
        style: {
          background: `var(--mist-1)`,
          width: `46rem`,
          height: `46rem`,
          top: `-14rem`,
          left: `-10rem`,
          animation: `drift-a 34s ease-in-out infinite`,
        },
      }),
      (0, t.jsx)(`div`, {
        className: `mesh-blob`,
        style: {
          background: `var(--mist-2)`,
          width: `34rem`,
          height: `34rem`,
          top: `4rem`,
          right: `-8rem`,
          animation: `drift-b 46s ease-in-out infinite`,
        },
      }),
      (0, t.jsx)(`div`, {
        className: `mesh-blob`,
        style: {
          background: `var(--mist-3)`,
          width: `40rem`,
          height: `40rem`,
          bottom: `-18rem`,
          left: `30%`,
          animation: `drift-c 58s ease-in-out infinite`,
        },
      }),
      (0, t.jsx)(`div`, { className: `rule-grid absolute inset-0 opacity-40` }),
    ],
  });
}
export { n as t };
