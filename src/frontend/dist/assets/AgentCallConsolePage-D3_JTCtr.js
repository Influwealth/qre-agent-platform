import { r as reactExports, j as jsxRuntimeExports, L as Layout, B as Button, ag as RefreshCw, T as TriangleAlert, p as Card, q as CardContent, V as ChevronDown, h as ChevronRight, e as cn, S as SovereignTimestamp } from "./index-Lg3DXElI.js";
const MOCK_RUNS = [
  {
    id: "1",
    type: "deterministic_classification",
    target: "ICP Canister R&D Sprint 4",
    durationMs: 12,
    timestamp: BigInt(Date.now() - 3e5) * BigInt(1e6),
    status: "completed",
    isMock: false,
    inputJson: '{"activity_id":"act_001","title":"ICP Canister R&D Sprint 4"}',
    outputJson: '{"eligibility_score":87.5,"parts_passed":4}'
  },
  {
    id: "2",
    type: "llm_mock_analysis",
    target: "Quantum Algorithm Research",
    durationMs: 45,
    timestamp: BigInt(Date.now() - 9e5) * BigInt(1e6),
    status: "completed",
    isMock: true,
    inputJson: '{"activity_id":"act_002","classical_score":72.5}',
    outputJson: '{"ai_reasoning":"Strong R&D evidence...","risk_flags":[]}'
  },
  {
    id: "3",
    type: "pattern_scan",
    target: "User: demo@example.com",
    durationMs: 234,
    timestamp: BigInt(Date.now() - 72e5) * BigInt(1e6),
    status: "completed",
    isMock: false,
    patternsFound: 3,
    inputJson: '{"user_principal":"2vxsx-fae"}',
    outputJson: '{"patterns":[{"type":"high_scrutiny"},{"type":"vague_descriptions"},{"type":"likely_missed"}]}'
  },
  {
    id: "4",
    type: "form_6765_generation",
    target: "Period: 2025 Q1",
    durationMs: 1200,
    timestamp: BigInt(Date.now() - 864e5) * BigInt(1e6),
    status: "completed",
    isMock: false,
    inputJson: '{"period_start":"2025-01-01","period_end":"2025-03-31"}',
    outputJson: '{"estimated_credit":12450.00}'
  }
];
const TYPE_CONFIG = {
  deterministic_classification: {
    label: "Classification",
    cls: "bg-primary/15 text-primary border-primary/30"
  },
  llm_mock_analysis: {
    label: "LLM Analysis",
    cls: "bg-[#22c55e]/15 text-[#22c55e] border-[#22c55e]/30"
  },
  pattern_scan: {
    label: "Pattern Scan",
    cls: "bg-[#f59e0b]/15 text-[#f59e0b] border-[#f59e0b]/30"
  },
  form_6765_generation: {
    label: "Form 6765",
    cls: "bg-[#06b6d4]/15 text-[#06b6d4] border-[#06b6d4]/30"
  }
};
const FILTER_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "deterministic_classification", label: "Classification" },
  { value: "llm_mock_analysis", label: "LLM" },
  { value: "pattern_scan", label: "Pattern" },
  { value: "form_6765_generation", label: "Form" }
];
function formatDuration(ms) {
  return ms >= 1e3 ? `${(ms / 1e3).toFixed(1)}s` : `${ms}ms`;
}
function prettyJson(raw) {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return raw;
  }
}
function AgentCallConsolePage() {
  const [selectedRunId, setSelectedRunId] = reactExports.useState(null);
  const [filterType, setFilterType] = reactExports.useState("all");
  const filtered = filterType === "all" ? MOCK_RUNS : MOCK_RUNS.filter((r) => r.type === filterType);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "agent_console.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-score font-bold text-foreground tracking-tight", children: "Agent Call Console" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Monitor deterministic and AI agent runs across the pipeline." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: filterType,
                onChange: (e) => setFilterType(e.target.value),
                className: "rounded-md border border-border bg-secondary px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
                "data-ocid": "agent_console.filter_select",
                children: FILTER_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
                "data-ocid": "agent_console.refresh_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5" }),
                  "Refresh"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 mt-0.5 shrink-0 text-[#f59e0b]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#f59e0b]", children: "Agent call console is in design-stub mode. Live run data will populate when the LLM endpoint is configured." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "agent_console.runs_table",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: filtered.map((run, i) => {
              const typeConf = TYPE_CONFIG[run.type];
              const isExpanded = selectedRunId === run.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": `agent_console.run.${i + 1}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedRunId(isExpanded ? null : run.id),
                    className: "w-full flex items-center gap-4 px-4 py-3 hover:bg-secondary/40 transition-colors text-left",
                    "aria-expanded": isExpanded,
                    "data-ocid": `agent_console.run_toggle.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-muted-foreground", children: isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold tracking-wide shrink-0",
                            typeConf.cls
                          ),
                          children: typeConf.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm text-foreground truncate min-w-0", children: run.target }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs tabular-nums text-muted-foreground shrink-0", children: formatDuration(run.durationMs) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SovereignTimestamp,
                        {
                          timestamp: run.timestamp,
                          label: "",
                          className: "shrink-0 hidden sm:flex"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/15 px-2 py-0.5 font-score text-xs text-[#22c55e] shrink-0", children: [
                        "● ",
                        run.status
                      ] }),
                      run.isMock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "rounded border border-border bg-secondary/60 px-1.5 py-0.5 font-score text-xs text-muted-foreground shrink-0",
                          "data-ocid": `agent_console.mock_badge.${i + 1}`,
                          children: "Mock"
                        }
                      )
                    ]
                  }
                ),
                isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-4 pb-4 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4",
                    "data-ocid": `agent_console.run_detail.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Input" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "rounded-lg bg-[#0a0a0f] border border-border p-3 font-mono text-xs text-foreground overflow-x-auto", children: prettyJson(run.inputJson) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Output" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "rounded-lg bg-[#0a0a0f] border border-border p-3 font-mono text-xs text-foreground overflow-x-auto", children: prettyJson(run.outputJson) })
                      ] })
                    ]
                  }
                )
              ] }, run.id);
            }) }) })
          }
        )
      ]
    }
  ) });
}
export {
  AgentCallConsolePage
};
