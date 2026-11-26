import { m as createLucideIcon, ae as usePatterns, r as reactExports, af as PatternType, j as jsxRuntimeExports, L as Layout, B as Button, ag as RefreshCw, T as TriangleAlert, ah as Clock, e as cn, S as SovereignTimestamp, a4 as Link, ai as Activity, aj as Brain, i as CircleCheck, ak as TrendingUp } from "./index-Lg3DXElI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const PATTERN_DOTS = {
  [PatternType.hours_trend]: {
    color: "text-primary",
    dot: "bg-primary",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" })
  },
  [PatternType.vague_descriptions]: {
    color: "text-amber-400",
    dot: "bg-amber-400",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" })
  },
  [PatternType.likely_missed]: {
    color: "text-emerald-400",
    dot: "bg-emerald-400",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" })
  },
  [PatternType.high_scrutiny]: {
    color: "text-destructive",
    dot: "bg-destructive",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5" })
  },
  [PatternType.credential_gap]: {
    color: "text-indigo-400",
    dot: "bg-indigo-400",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-3.5 h-3.5" })
  }
};
const TYPE_ROWS = [
  PatternType.hours_trend,
  PatternType.vague_descriptions,
  PatternType.likely_missed,
  PatternType.high_scrutiny,
  PatternType.credential_gap
];
const TYPE_LABELS = {
  [PatternType.hours_trend]: "Hours Trend",
  [PatternType.vague_descriptions]: "Vague Descriptions",
  [PatternType.likely_missed]: "Likely Missed",
  [PatternType.high_scrutiny]: "High Scrutiny",
  [PatternType.credential_gap]: "Credential Gap"
};
function SummaryPill({
  type,
  count
}) {
  const cfg = PATTERN_DOTS[type];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1",
        count === 0 && "opacity-40"
      ),
      "data-ocid": `pattern_summary.${type}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("w-2 h-2 rounded-full shrink-0", cfg.dot) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("font-score text-xs", cfg.color), children: TYPE_LABELS[type] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs font-bold text-foreground", children: count })
      ]
    }
  );
}
function TimelineDot({
  insight,
  xPct,
  rowIdx,
  isSelected,
  onClick
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "aria-label": `Pattern: ${insight.description.slice(0, 60)}`,
      "data-ocid": `pattern_timeline.dot.${insight.id}`,
      onClick,
      className: "absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer",
      style: {
        left: `${xPct}%`,
        top: `${(rowIdx + 0.5) * (100 / TYPE_ROWS.length)}%`
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: cn(
            "block w-3.5 h-3.5 rounded-full border-2 border-background transition-transform",
            "group-hover:scale-150",
            cfg.dot,
            isSelected && "scale-150 ring-2 ring-offset-1 ring-offset-background",
            isSelected && `ring-current ${cfg.color}`
          )
        }
      )
    }
  );
}
function Timeline({
  insights,
  selectedId,
  onSelect
}) {
  if (insights.length === 0) return null;
  const dates = insights.map((i) => new Date(i.time_window_start).getTime()).filter(Boolean);
  const minDate = Math.min(...dates);
  const maxDate = Math.max(...dates);
  const range = maxDate - minDate || 1;
  const xPct = (insight) => {
    const d = new Date(insight.time_window_start).getTime();
    return 5 + (d - minDate) / range * 90;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full border border-border rounded-lg bg-card overflow-hidden",
      style: { height: `${TYPE_ROWS.length * 52}px` },
      "data-ocid": "pattern_timeline",
      "aria-label": "Pattern insight timeline",
      children: [
        TYPE_ROWS.map((type, rowIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "absolute left-0 right-0 flex items-center px-3",
              rowIdx % 2 === 0 && "bg-secondary/20"
            ),
            style: {
              top: `${rowIdx * (100 / TYPE_ROWS.length)}%`,
              height: `${100 / TYPE_ROWS.length}%`
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "font-score text-xs w-[130px] shrink-0",
                  PATTERN_DOTS[type].color
                ),
                children: TYPE_LABELS[type]
              }
            )
          },
          type
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute left-[138px] right-3 bottom-3 h-px bg-border",
            "aria-hidden": "true"
          }
        ),
        insights.map((insight) => {
          const rowIdx = TYPE_ROWS.indexOf(insight.pattern_type);
          if (rowIdx < 0) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            TimelineDot,
            {
              insight,
              xPct: xPct(insight),
              rowIdx,
              isSelected: selectedId === insight.id,
              onClick: () => onSelect(insight.id)
            },
            insight.id
          );
        })
      ]
    }
  );
}
function DetailSidebar({
  insight,
  onClose
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "aside",
    {
      className: "border border-border rounded-lg bg-card p-5 space-y-4 flex-shrink-0 w-full lg:w-80 xl:w-96",
      "data-ocid": "pattern_detail_sidebar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("w-2.5 h-2.5 rounded-full shrink-0", cfg.dot) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "font-score text-xs font-semibold uppercase tracking-widest",
                  cfg.color
                ),
                children: TYPE_LABELS[insight.pattern_type]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground transition-colors shrink-0",
              "aria-label": "Close detail",
              "data-ocid": "pattern_detail_sidebar.close_button",
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: insight.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Time Window" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-xs text-foreground", children: [
            insight.time_window_start,
            " → ",
            insight.time_window_end
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Confidence" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn("h-full rounded-full", cfg.dot),
                style: {
                  width: `${Math.round(insight.confidence_score * 100)}%`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs tabular-nums text-foreground", children: [
              Math.round(insight.confidence_score * 100),
              "%"
            ] })
          ] })
        ] }),
        insight.suggested_actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Suggested Actions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: insight.suggested_actions.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-1.5 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-primary mt-0.5 shrink-0", children: "→" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: action })
          ] }, action)) })
        ] }),
        insight.related_activity_ids.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Related Activities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-xs text-muted-foreground", children: [
            insight.related_activity_ids.length,
            " linked"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SovereignTimestamp, { timestamp: insight.created_at, label: "Detected" })
      ]
    }
  );
}
function InsightCard({
  insight,
  isSelected,
  onSelect,
  patternTypeBadgeClass
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  const confidencePct = Math.round(insight.confidence_score * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: cn(
        "rounded-lg border bg-card p-5 space-y-3 transition-colors cursor-pointer text-left w-full",
        isSelected ? "border-primary" : "border-border hover:border-primary/50"
      ),
      onClick: onSelect,
      "aria-pressed": isSelected,
      "data-ocid": `pattern_card.${insight.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-score text-xs font-medium",
                patternTypeBadgeClass(insight.pattern_type)
              ),
              children: [
                cfg.icon,
                TYPE_LABELS[insight.pattern_type]
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SovereignTimestamp, { timestamp: insight.created_at, label: "" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: insight.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn("h-full rounded-full", cfg.dot),
              style: { width: `${confidencePct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs tabular-nums text-muted-foreground", children: [
            confidencePct,
            "% confidence"
          ] })
        ] }),
        insight.suggested_actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: insight.suggested_actions.slice(0, 2).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-1.5 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-primary shrink-0 mt-0.5", children: "→" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: a })
            ]
          },
          a
        )) }),
        insight.related_activity_ids.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/mcp/activities",
            className: "inline-flex items-center gap-1 text-xs text-primary hover:underline",
            "data-ocid": `pattern_card.${insight.id}.view_activities_link`,
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-3 h-3" }),
              "View ",
              insight.related_activity_ids.length,
              " related activit",
              insight.related_activity_ids.length === 1 ? "y" : "ies"
            ]
          }
        )
      ]
    }
  );
}
function PatternInsightGraphPage() {
  const {
    insights,
    analyzing,
    error,
    runAnalysis,
    loadInsights,
    patternTypeBadgeClass
  } = usePatterns();
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const hasLoaded = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      loadInsights();
    }
  }, [loadInsights]);
  const selectedInsight = insights.find((i) => i.id === selectedId) ?? null;
  const byType = Object.fromEntries(
    TYPE_ROWS.map((type) => [
      type,
      insights.filter((i) => i.pattern_type === type).length
    ])
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-4",
        "data-ocid": "pattern_graph.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-xl font-semibold text-foreground", children: "Agent Pattern Analysis" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "AI-detected patterns across your R&D activity history" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: runAnalysis,
              disabled: analyzing,
              "data-ocid": "pattern_graph.run_analysis_button",
              className: "gap-2 shrink-0",
              children: [
                analyzing ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                analyzing ? "Analyzing..." : "Run Analysis"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex flex-wrap gap-2",
        "data-ocid": "pattern_graph.summary_row",
        children: TYPE_ROWS.map((type) => /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryPill, { type, count: byType[type] }, type))
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 rounded-lg border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive",
        "data-ocid": "pattern_graph.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 shrink-0" }),
          error
        ]
      }
    ),
    !analyzing && insights.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center",
        "data-ocid": "pattern_graph.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-10 h-10 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-medium text-foreground", children: "No patterns detected" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Run analysis to detect patterns across your R&D activities." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: runAnalysis,
              variant: "outline",
              className: "mt-4 gap-2",
              "data-ocid": "pattern_graph.empty_run_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                "Run Analysis"
              ]
            }
          )
        ]
      }
    ),
    insights.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Timeline — click any dot to inspect" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Timeline,
          {
            insights,
            selectedId,
            onSelect: (id) => setSelectedId((cur) => cur === id ? null : id)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4",
            "data-ocid": "pattern_graph.card_list",
            children: insights.map((insight) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              InsightCard,
              {
                insight,
                isSelected: selectedId === insight.id,
                onSelect: () => setSelectedId(
                  (cur) => cur === insight.id ? null : insight.id
                ),
                patternTypeBadgeClass
              },
              insight.id
            ))
          }
        ),
        selectedInsight && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DetailSidebar,
          {
            insight: selectedInsight,
            onClose: () => setSelectedId(null)
          }
        )
      ] })
    ] }),
    analyzing && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
        "data-ocid": "pattern_graph.loading_state",
        children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-36 rounded-lg border border-border bg-card animate-pulse"
          },
          i
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Pattern analysis runs deterministically on your activity corpus. Results update each time you run analysis." })
    ] })
  ] }) });
}
export {
  PatternInsightGraphPage
};
