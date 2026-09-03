import { n as __toESM } from "../_runtime.mjs";
import {
  n as require_react,
  r as require_jsx_runtime,
} from "../_libs/react+tanstack__react-query.mjs";
import { t as PageHeader } from "./PageHeader-CFCFHyxY.mjs";
import { u as CircleCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-G-AOfCLj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var field =
  "mt-1.5 w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent";
function Register() {
  const [done, setDone] = (0, import_react.useState)(false);
  const [team, setTeam] = (0, import_react.useState)("");
  if (done)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      import_jsx_runtime.Fragment,
      {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
            eyebrow: "Registration",
            title: "You're in — thank you!",
            intro: "We've got your details and we're glad you're joining us.",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
            className: "container-page py-16",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "max-w-2xl rounded-2xl border border-border bg-card p-8",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                  className: "size-8 text-accent",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
                  className: "mt-4 text-2xl",
                  children: [
                    team ? `${team},` : "Your team",
                    " is registered for the 5th Meridian National Arbitration Moot.",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className:
                    "mt-3 text-sm leading-relaxed text-muted-foreground",
                  children:
                    "A confirmation is on its way to the email you gave us, with the rulebook, the moot problem and the payment details. If it hasn't arrived within a day, write to us at meridian@ashgrovenlu.edu and we'll sort it out.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  onClick: () => setDone(false),
                  className:
                    "mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent",
                  children: "Register another team",
                }),
              ],
            }),
          }),
        ],
      },
    );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_jsx_runtime.Fragment,
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
          eyebrow: "5th Edition · November 2026",
          title: "Register your team",
          intro:
            "Three students per team — two speakers and one researcher. It takes about three minutes, and you can email us to change anything later.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
          className: "container-page py-16",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
            className: "max-w-3xl space-y-10",
            onSubmit: (e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setTeam(String(data.get("institution") ?? ""));
              setDone(true);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
                className: "rounded-2xl border border-border bg-surface p-7",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
                    className:
                      "px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent",
                    children: "Your institution",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid gap-5 sm:grid-cols-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Institution name",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "institution",
                            required: true,
                            maxLength: 120,
                            className: field,
                            placeholder: "Whitfield Law College",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "City",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "city",
                            required: true,
                            maxLength: 80,
                            className: field,
                            placeholder: "Ashgrove",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Team code (if your college gave you one)",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "code",
                            maxLength: 20,
                            className: field,
                            placeholder: "Optional",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Category",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "select",
                            {
                              name: "category",
                              required: true,
                              className: field,
                              defaultValue: "five-year",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "option",
                                  {
                                    value: "five-year",
                                    children: "Five-year programme",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "option",
                                  {
                                    value: "three-year",
                                    children: "Three-year programme",
                                  },
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  "option",
                                  {
                                    value: "llm",
                                    children: "LL.M.",
                                  },
                                ),
                              ],
                            },
                          ),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
                className: "rounded-2xl border border-border bg-surface p-7",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
                    className:
                      "px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent",
                    children: "Your team",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid gap-5 sm:grid-cols-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Speaker 1",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "speaker1",
                            required: true,
                            maxLength: 100,
                            className: field,
                            placeholder: "Full name",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Speaker 2",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "speaker2",
                            required: true,
                            maxLength: 100,
                            className: field,
                            placeholder: "Full name",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Researcher",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "researcher",
                            required: true,
                            maxLength: 100,
                            className: field,
                            placeholder: "Full name",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Year of study",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "year",
                            required: true,
                            maxLength: 20,
                            className: field,
                            placeholder: "e.g. 3rd year",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
                className: "rounded-2xl border border-border bg-surface p-7",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
                    className:
                      "px-2 text-sm font-semibold uppercase tracking-[0.16em] text-accent",
                    children: "How we reach you",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid gap-5 sm:grid-cols-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Email",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            type: "email",
                            name: "email",
                            required: true,
                            maxLength: 255,
                            className: field,
                            placeholder: "you@college.edu",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm",
                        children: [
                          "Phone",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                            name: "phone",
                            required: true,
                            maxLength: 20,
                            className: field,
                            placeholder: "10-digit number",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                        className: "block text-sm sm:col-span-2",
                        children: [
                          "Anything we should know?",
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            "textarea",
                            {
                              name: "notes",
                              rows: 3,
                              maxLength: 600,
                              className: field,
                              placeholder:
                                "Travel, accessibility, dietary needs — anything at all.",
                            },
                          ),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "submit",
                className:
                  "rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90",
                children: "Send registration",
              }),
            ],
          }),
        }),
      ],
    },
  );
}
//#endregion
export { Register as component };
