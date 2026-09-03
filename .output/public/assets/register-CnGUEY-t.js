import { r as e, t } from "./react-OrosJ8bI.js";
import { l as n, s as r } from "./index-CD_uPSIO.js";
import { t as i } from "./PageHeader-BF25WZkF.js";
var a = r(`circle-check`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  o = e(t()),
  s = n(),
  c = `mt-1.5 w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent`;
function l() {
  let [e, t] = (0, o.useState)(!1),
    [n, r] = (0, o.useState)(``);
  return e
    ? (0, s.jsxs)(s.Fragment, {
        children: [
          (0, s.jsx)(i, {
            eyebrow: `Registration`,
            title: `You're in — thank you!`,
            intro: `We've got your details and we're glad you're joining us.`,
          }),
          (0, s.jsx)(`section`, {
            className: `container-page py-16`,
            children: (0, s.jsxs)(`div`, {
              className: `max-w-2xl rounded-2xl border border-border bg-card p-8`,
              children: [
                (0, s.jsx)(a, { className: `size-8 text-accent` }),
                (0, s.jsxs)(`h2`, {
                  className: `mt-4 text-2xl`,
                  children: [
                    n ? `${n},` : `Your team`,
                    ` is registered for the 5th Meridian National Arbitration Moot.`,
                  ],
                }),
                (0, s.jsx)(`p`, {
                  className: `mt-3 text-sm leading-relaxed text-muted-foreground`,
                  children: `A confirmation is on its way to the email you gave us, with the rulebook, the moot problem and the payment details. If it hasn't arrived within a day, write to us at meridian@ashgrovenlu.edu and we'll sort it out.`,
                }),
                (0, s.jsx)(`button`, {
                  type: `button`,
                  onClick: () => t(!1),
                  className: `mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent`,
                  children: `Register another team`,
                }),
              ],
            }),
          }),
        ],
      })
    : (0, s.jsxs)(s.Fragment, {
        children: [
          (0, s.jsx)(i, {
            eyebrow: `5th Edition · November 2026`,
            title: `Register your team`,
            intro: `Three students per team — two speakers and one researcher. It takes about three minutes, and you can email us to change anything later.`,
          }),
          (0, s.jsx)(`section`, {
            className: `container-page py-16`,
            children: (0, s.jsxs)(`form`, {
              className: `max-w-3xl space-y-10`,
              onSubmit: (e) => {
                e.preventDefault();
                let n = new FormData(e.currentTarget);
                (r(String(n.get(`institution`) ?? ``)), t(!0));
              },
              children: [
                (0, s.jsxs)(`fieldset`, {
                  className: `rounded-2xl border border-border bg-surface p-7`,
                  children: [
                    (0, s.jsx)(`legend`, {
                      className: `px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent`,
                      children: `Your institution`,
                    }),
                    (0, s.jsxs)(`div`, {
                      className: `grid gap-5 sm:grid-cols-2`,
                      children: [
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Institution name`,
                            (0, s.jsx)(`input`, {
                              name: `institution`,
                              required: !0,
                              maxLength: 120,
                              className: c,
                              placeholder: `Whitfield Law College`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `City`,
                            (0, s.jsx)(`input`, {
                              name: `city`,
                              required: !0,
                              maxLength: 80,
                              className: c,
                              placeholder: `Ashgrove`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Team code (if your college gave you one)`,
                            (0, s.jsx)(`input`, {
                              name: `code`,
                              maxLength: 20,
                              className: c,
                              placeholder: `Optional`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Category`,
                            (0, s.jsxs)(`select`, {
                              name: `category`,
                              required: !0,
                              className: c,
                              defaultValue: `five-year`,
                              children: [
                                (0, s.jsx)(`option`, {
                                  value: `five-year`,
                                  children: `Five-year programme`,
                                }),
                                (0, s.jsx)(`option`, {
                                  value: `three-year`,
                                  children: `Three-year programme`,
                                }),
                                (0, s.jsx)(`option`, {
                                  value: `llm`,
                                  children: `LL.M.`,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)(`fieldset`, {
                  className: `rounded-2xl border border-border bg-surface p-7`,
                  children: [
                    (0, s.jsx)(`legend`, {
                      className: `px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent`,
                      children: `Your team`,
                    }),
                    (0, s.jsxs)(`div`, {
                      className: `grid gap-5 sm:grid-cols-2`,
                      children: [
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Speaker 1`,
                            (0, s.jsx)(`input`, {
                              name: `speaker1`,
                              required: !0,
                              maxLength: 100,
                              className: c,
                              placeholder: `Full name`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Speaker 2`,
                            (0, s.jsx)(`input`, {
                              name: `speaker2`,
                              required: !0,
                              maxLength: 100,
                              className: c,
                              placeholder: `Full name`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Researcher`,
                            (0, s.jsx)(`input`, {
                              name: `researcher`,
                              required: !0,
                              maxLength: 100,
                              className: c,
                              placeholder: `Full name`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Year of study`,
                            (0, s.jsx)(`input`, {
                              name: `year`,
                              required: !0,
                              maxLength: 20,
                              className: c,
                              placeholder: `e.g. 3rd year`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)(`fieldset`, {
                  className: `rounded-2xl border border-border bg-surface p-7`,
                  children: [
                    (0, s.jsx)(`legend`, {
                      className: `px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent`,
                      children: `How we reach you`,
                    }),
                    (0, s.jsxs)(`div`, {
                      className: `grid gap-5 sm:grid-cols-2`,
                      children: [
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Email`,
                            (0, s.jsx)(`input`, {
                              type: `email`,
                              name: `email`,
                              required: !0,
                              maxLength: 255,
                              className: c,
                              placeholder: `you@college.edu`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm`,
                          children: [
                            `Phone`,
                            (0, s.jsx)(`input`, {
                              name: `phone`,
                              required: !0,
                              maxLength: 20,
                              className: c,
                              placeholder: `10-digit number`,
                            }),
                          ],
                        }),
                        (0, s.jsxs)(`label`, {
                          className: `block text-sm sm:col-span-2`,
                          children: [
                            `Anything we should know?`,
                            (0, s.jsx)(`textarea`, {
                              name: `notes`,
                              rows: 3,
                              maxLength: 600,
                              className: c,
                              placeholder: `Travel, accessibility, dietary needs — anything at all.`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, s.jsx)(`button`, {
                  type: `submit`,
                  className: `rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90`,
                  children: `Send registration`,
                }),
              ],
            }),
          }),
        ],
      });
}
export { l as component };
