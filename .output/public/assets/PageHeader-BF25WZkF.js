import { l as e } from "./index-CD_uPSIO.js";
import { t } from "./LivingBackground-BkX2PjoE.js";
var n = e();
function r({ eyebrow: e, title: r, intro: i }) {
  return (0, n.jsxs)(`section`, {
    className: `relative isolate overflow-hidden border-b border-border`,
    children: [
      (0, n.jsx)(t, { variant: `subtle` }),
      (0, n.jsxs)(`div`, {
        className: `container-page py-20 md:py-28`,
        children: [
          (0, n.jsx)(`p`, {
            className: `text-xs font-semibold uppercase tracking-[0.22em] text-accent`,
            children: e,
          }),
          (0, n.jsx)(`h1`, {
            className: `mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl`,
            children: r,
          }),
          (0, n.jsx)(`p`, {
            className: `mt-5 max-w-2xl text-base text-muted-foreground md:text-lg`,
            children: i,
          }),
        ],
      }),
    ],
  });
}
export { r as t };
