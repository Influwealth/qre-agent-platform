import { r as reactExports, j as jsxRuntimeExports, L as Layout, B as Button, p as Card, aq as CardHeader, ar as CardTitle, q as CardContent, S as SovereignTimestamp, e as cn } from "./index-Lg3DXElI.js";
const MOCK_SESSIONS = [
  {
    id: "xr_001",
    device: "Quest 3",
    principal: "2vxsx...",
    started: BigInt(Date.now() - 18e4) * BigInt(1e6),
    heartbeat: BigInt(Date.now() - 1e4) * BigInt(1e6),
    scope: ["activities", "timeline", "forms"],
    status: "active"
  },
  {
    id: "xr_002",
    device: "WebXR Browser",
    principal: "3abc...",
    started: BigInt(Date.now() - 6e5) * BigInt(1e6),
    heartbeat: BigInt(Date.now() - 12e4) * BigInt(1e6),
    scope: ["activities"],
    status: "idle"
  }
];
const DATA_SCOPES = [
  { id: "activities", label: "Activities" },
  { id: "timeline", label: "Timeline Data" },
  { id: "risk_heatmaps", label: "Risk Heatmaps" },
  { id: "forms", label: "Form 6765 + Narrative" }
];
const XR_API_SURFACE = {
  endpoints: [
    {
      path: "/xr/activities",
      method: "GET",
      description: "List all activities with eligibility and risk data",
      returns: "Array<RDActivity>"
    },
    {
      path: "/xr/timeline",
      method: "GET",
      description: "Activity timeline grouped by month for 3D rendering",
      returns: "Array<TimelineMonth>"
    },
    {
      path: "/xr/risk-heatmap",
      method: "GET",
      description: "Risk scores per activity mapped to spatial coordinates",
      returns: "Array<RiskPoint>"
    },
    {
      path: "/xr/form-6765",
      method: "GET",
      description: "Form 6765 fields and narrative for floating panel",
      returns: "Form6765Data"
    }
  ]
};
function XRBridgePanelPage() {
  const [enabledScopes, setEnabledScopes] = reactExports.useState(
    /* @__PURE__ */ new Set(["activities", "timeline", "risk_heatmaps", "forms"])
  );
  function toggleScope(id) {
    setEnabledScopes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  function handleConnect() {
    alert("XR runtime not configured");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "xr_bridge.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "text-2xl font-score font-bold tracking-tight text-[#06b6d4]",
                style: { color: "#06b6d4" },
                children: "XR Bridge Panel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Control surface for XR session data exposure and device management." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: handleConnect,
              className: "gap-2 shrink-0 border-[#06b6d4]/20 bg-[#06b6d4]/10 text-[#06b6d4] hover:bg-[#06b6d4]/20 hover:text-[#06b6d4]",
              variant: "outline",
              "data-ocid": "xr_bridge.connect_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "◎" }),
                "Connect XR Device"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 rounded-lg border border-[#06b6d4]/30 bg-[#06b6d4]/[0.03] px-4 py-3",
            "data-ocid": "xr_bridge.connection_banner",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-[#f59e0b] shrink-0 animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-sm text-[#06b6d4]", children: "XR Runtime: Not Connected" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground", children: "Unity WebGL + XR runtime required" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "xr_bridge.sessions_table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base font-score text-[#06b6d4]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "◈" }),
                " Active Sessions"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: MOCK_SESSIONS.map((session, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-wrap items-center gap-4 px-4 py-3",
                  "data-ocid": `xr_bridge.session.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-score text-sm text-foreground font-medium w-32 shrink-0", children: session.device }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-score text-xs text-muted-foreground w-24 shrink-0 truncate", children: session.principal }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SovereignTimestamp,
                      {
                        timestamp: session.started,
                        label: "Started",
                        className: "shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SovereignTimestamp,
                      {
                        timestamp: session.heartbeat,
                        label: "Heartbeat",
                        className: "shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 flex-1", children: session.scope.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "inline-flex items-center rounded border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-2 py-0.5 font-score text-xs text-[#06b6d4]",
                        children: s
                      },
                      s
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold shrink-0",
                          session.status === "active" ? "border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]" : "border-border bg-secondary/50 text-muted-foreground"
                        ),
                        children: [
                          "● ",
                          session.status
                        ]
                      }
                    )
                  ]
                },
                session.id
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "xr_bridge.data_exposure_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-score text-foreground", children: "Data Exposure" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: DATA_SCOPES.map(({ id, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  className: "flex items-center gap-3 cursor-pointer rounded-md border border-border bg-secondary/30 px-3 py-2.5 hover:bg-secondary/50 transition-colors",
                  "data-ocid": `xr_bridge.scope_toggle_${id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: enabledScopes.has(id),
                        onChange: () => toggleScope(id),
                        className: "w-4 h-4 rounded accent-[#06b6d4]",
                        "aria-label": `Enable ${label} for XR`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: label })
                  ]
                },
                id
              )) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "xr_bridge.scene_graph_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-score text-foreground", children: "Scene Graph — Audit_Room" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 font-mono text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#06b6d4]", children: "◉ Scene: Audit_Room" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "├── ActivityTimeline_3D" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "│ ├── TimelineNode [month x activity]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "│ └── HoverCard [activity detail]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "├── RiskHeatmap_Surface" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "│ └── HeatPoint [score → color → height]" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "├── FloatingPanel_ActivityDetail" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "│ ├── FourPartTest_Grid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "│ └── QuantumScore_Ring" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-4", children: "└── FloatingPanel_FormPreview" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pl-8", children: "└── Form6765_Fields" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "XR Devices" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: [
                    { name: "Meta Quest 3", status: "disconnected" },
                    { name: "HoloLens 2", status: "disconnected" },
                    { name: "Apple Vision Pro", status: "disconnected" },
                    { name: "WebXR Browser", status: "idle" }
                  ].map(({ name, status }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "w-1.5 h-1.5 rounded-full shrink-0",
                          status === "idle" ? "bg-[#f59e0b]" : "bg-border"
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: status })
                  ] }, name)) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "xr_bridge.api_surface_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-score text-foreground", children: "API Surface" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "rounded-lg bg-[#0a0a0f] border border-border p-4 font-mono text-xs text-foreground overflow-x-auto", children: JSON.stringify(XR_API_SURFACE, null, 2) }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start gap-3 rounded-lg border border-[#06b6d4]/30 bg-[#06b6d4]/[0.03] px-4 py-3",
            "data-ocid": "xr_bridge.stub_notice",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 shrink-0 text-[#06b6d4]", children: "◎" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#06b6d4]", children: "Full XR sessions require Unity WebGL + XR runtime deployment. This panel provides the API surface and configuration interface for when the XR layer is ready." })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  XRBridgePanelPage
};
