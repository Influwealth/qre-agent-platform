import { m as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Layout, T as TriangleAlert, p as Card, aq as CardHeader, ar as CardTitle, q as CardContent, y as Label, E as Eye, B as Button } from "./index-Lg3DXElI.js";
import { U as Upload } from "./upload-BLMXWr5S.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
const COLOR_LABELS = [
  { key: "primary", label: "Primary / Indigo" },
  { key: "eligible", label: "Eligible / Green" },
  { key: "borderline", label: "Borderline / Amber" },
  { key: "ineligible", label: "Ineligible / Red" }
];
function TenantThemeProviderPage() {
  const [colors, setColors] = reactExports.useState({
    primary: "#6366f1",
    eligible: "#22c55e",
    borderline: "#f59e0b",
    ineligible: "#ef4444"
  });
  const [logoFile, setLogoFile] = reactExports.useState(null);
  function handleColorChange(key, value) {
    setColors((prev) => ({ ...prev, [key]: value }));
  }
  function handleLogoChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) setLogoFile(file.name);
  }
  function handleSave() {
    alert("Theme saved (demo mode)");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-3xl mx-auto space-y-6",
      "data-ocid": "tenant_theme.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-score font-bold text-foreground tracking-tight", children: "Tenant Theming" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Configure brand colors and logo for your tenant workspace." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 mt-0.5 shrink-0 text-[#f59e0b]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#f59e0b]", children: "Tenant theming requires multi-tenant configuration. This preview shows the theming interface." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_theme.color_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base font-score", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "w-4 h-4 text-primary" }),
                "Color Configuration"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-6", children: COLOR_LABELS.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col gap-2",
                  "data-ocid": `tenant_theme.color_${key}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-widest font-score", children: label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-10 h-10 rounded-lg border border-border overflow-hidden shadow-inner cursor-pointer shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "color",
                            value: colors[key],
                            onChange: (e) => handleColorChange(key, e.target.value),
                            className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
                            "aria-label": `${label} color picker`,
                            "data-ocid": `tenant_theme.color_picker_${key}`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-full h-full rounded-lg",
                            style: { backgroundColor: colors[key] }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-sm tabular-nums text-foreground", children: colors[key].toUpperCase() })
                    ] })
                  ]
                },
                key
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_theme.logo_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base font-score", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 text-primary" }),
                "Logo Upload"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-secondary/30 px-6 py-8 text-center hover:border-primary/40 hover:bg-secondary/50 transition-colors",
                  "data-ocid": "tenant_theme.logo_dropzone",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-secondary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-5 h-5 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: logoFile ? logoFile : "Drop your logo here" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "SVG, PNG, or JPG recommended" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "logo-upload",
                        className: "cursor-pointer rounded-md border border-border bg-secondary px-3 py-1.5 text-xs text-foreground hover:bg-secondary/80 transition-colors",
                        "data-ocid": "tenant_theme.logo_upload_button",
                        children: "Browse files"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "logo-upload",
                        type: "file",
                        accept: "image/*",
                        className: "sr-only",
                        onChange: handleLogoChange
                      }
                    )
                  ]
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_theme.preview_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base font-score", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 text-primary" }),
                "Preview"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: COLOR_LABELS.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "inline-flex items-center rounded-full px-3 py-1 font-score text-xs font-semibold border tracking-wide",
                  style: {
                    backgroundColor: `${colors[key]}22`,
                    borderColor: `${colors[key]}66`,
                    color: colors[key]
                  },
                  "data-ocid": `tenant_theme.preview_pill_${key}`,
                  children: label.split(" / ")[0]
                },
                key
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: handleSave,
            className: "gap-2",
            "data-ocid": "tenant_theme.save_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4" }),
              "Save Theme"
            ]
          }
        ) })
      ]
    }
  ) });
}
export {
  TenantThemeProviderPage
};
