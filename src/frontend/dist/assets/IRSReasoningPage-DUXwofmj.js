import { a6 as useSearch, n as useNavigate, u as useBackend, c as useQuery, r as reactExports, j as jsxRuntimeExports, L as Layout, a4 as Link, B as Button, Z as ArrowLeft, i as CircleCheck, a7 as CircleX, e as cn } from "./index-Lg3DXElI.js";
import { R as RiskFlagBadge } from "./RiskFlagBadge-Pfmk8io1.js";
const PART_KEYWORDS = {
  permitted_purpose: [
    "new",
    "improve",
    "build",
    "develop",
    "create",
    "system",
    "software",
    "platform",
    "prototype"
  ],
  technological_in_nature: [
    "code",
    "algorithm",
    "ai",
    "machine learning",
    "blockchain",
    "api",
    "database",
    "canister",
    "icp",
    "quantum",
    "data",
    "compute"
  ],
  elimination_of_uncertainty: [
    "uncertain",
    "problem",
    "challenge",
    "research",
    "explore",
    "test",
    "debug",
    "investigate",
    "figure out"
  ],
  process_of_experimentation: [
    "experiment",
    "iterate",
    "prototype",
    "trial",
    "benchmark",
    "validate",
    "proof of concept",
    "version",
    "refine"
  ]
};
const PART_LABELS = {
  permitted_purpose: "Permitted Purpose",
  technological_in_nature: "Technological in Nature",
  elimination_of_uncertainty: "Elimination of Uncertainty",
  process_of_experimentation: "Process of Experimentation"
};
const PART_DESCRIPTIONS = {
  permitted_purpose: "The activity must be intended to develop a new or improved component — product, process, technique, formula, invention, or software.",
  technological_in_nature: "The process of experimentation must fundamentally rely on principles of physical, biological, or computer science or engineering.",
  elimination_of_uncertainty: "There must be uncertainty at the outset about the capability, method, or appropriate design of the component.",
  process_of_experimentation: "The taxpayer must evaluate alternatives through simulation, modeling, systematic trial and error, or similar methods."
};
function matchKeywords(text, keywords) {
  const lower = text.toLowerCase();
  return keywords.filter((kw) => lower.includes(kw));
}
function buildScoreBreakdown(activity) {
  const {
    four_part_test_result: ft,
    hours_spent: h,
    description: d,
    agent_reasoning
  } = activity;
  const parts = [
    ft.permitted_purpose,
    ft.technological_in_nature,
    ft.elimination_of_uncertainty,
    ft.process_of_experimentation
  ];
  const passed = parts.filter(Boolean).length;
  const base = passed / 4 * 80;
  const text = `${d} ${agent_reasoning}`.toLowerCase();
  const items = [
    {
      label: `Four-Part Test (${passed}/4 passed) × 80`,
      value: base,
      type: "="
    }
  ];
  if (text.includes("hypothesis"))
    items.push({ label: "Hypothesis documented", value: 5, type: "+" });
  if (text.includes("result"))
    items.push({ label: "Results documented", value: 5, type: "+" });
  if (text.includes("novel"))
    items.push({ label: "Novel approach identified", value: 5, type: "+" });
  if (h >= 10)
    items.push({ label: "Significant hours (≥10)", value: 5, type: "+" });
  const penalties = [
    "routine",
    "maintenance",
    "clerical",
    "admin",
    "marketing"
  ];
  const penaltyHits = penalties.filter((p) => text.includes(p));
  if (penaltyHits.length)
    items.push({
      label: `Non-R&D keywords: ${penaltyHits.join(", ")}`,
      value: 15,
      type: "-"
    });
  if (h > 320)
    items.push({ label: "Overclaim flag (>320 hrs)", value: 10, type: "-" });
  const classical = Math.max(
    0,
    Math.min(
      100,
      items.reduce(
        (acc, it) => it.type === "-" ? acc - it.value : acc + (it.type === "+" ? it.value : 0),
        base
      )
    )
  );
  const adjustment = activity.quantum_adjusted_score - activity.eligibility_score;
  items.push({ label: "Classical Score", value: classical, type: "=" });
  items.push({
    label: "Quantum Adjustment (entanglement + context)",
    value: Math.abs(adjustment),
    type: adjustment >= 0 ? "+" : "-"
  });
  items.push({
    label: "Quantum-Adjusted Score",
    value: activity.quantum_adjusted_score,
    type: "="
  });
  return items;
}
function IRSReasoningPage() {
  const search = useSearch({ from: "/mcp/irs-reasoning" });
  const activityId = search.activityId ?? "";
  const navigate = useNavigate();
  const { actor, isFetching } = useBackend();
  const { data: activity, isLoading } = useQuery({
    queryKey: ["activity", activityId],
    queryFn: async () => {
      if (!actor || !activityId) return null;
      const all = await actor.list_my_activities(null, null);
      return all.find((a) => a.id === activityId) ?? null;
    },
    enabled: !!actor && !isFetching && !!activityId
  });
  const riskFlags = reactExports.useMemo(() => {
    if (!activity) return [];
    return activity.ai_risk_flags.map(
      (f) => ({
        severity: f.severity,
        description: f.description
      })
    );
  }, [activity]);
  const scoreBreakdown = reactExports.useMemo(
    () => activity ? buildScoreBreakdown(activity) : [],
    [activity]
  );
  if (!activityId) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-6 flex flex-col items-center justify-center py-24",
        "data-ocid": "mcp.irs_reasoning.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-4xl mb-4", children: "⚖️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-semibold text-foreground", children: "Select an activity to view IRS analysis" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 mb-4", children: "Navigate here from the Activity List using the IRS button." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/mcp/activities", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              "data-ocid": "mcp.irs_reasoning.go_to_list_button",
              children: "Go to Activity List"
            }
          ) })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "mcp.irs_reasoning.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "-ml-2",
            onClick: () => navigate({ to: "/mcp/activities" }),
            "data-ocid": "mcp.irs_reasoning.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
              "Activity List"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "IRS §41 Analysis" }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-64 rounded bg-secondary/50 animate-pulse" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-semibold text-foreground", children: (activity == null ? void 0 : activity.title) ?? "Unknown Activity" })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-32 rounded-lg bg-secondary/40 animate-pulse"
          },
          i
        )) }) : !activity ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "rounded-lg border border-border bg-card p-8 text-center",
            "data-ocid": "mcp.irs_reasoning.not_found",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm text-muted-foreground", children: "Activity not found." })
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Four-Part Test — Detailed Breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Object.keys(PART_KEYWORDS).map((key) => {
              const passed = activity.four_part_test_result[key];
              const matched = matchKeywords(
                `${activity.description} ${activity.title}`,
                PART_KEYWORDS[key]
              );
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-md border border-border bg-secondary/30 p-4 space-y-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      passed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 shrink-0 text-eligible" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 shrink-0 text-ineligible" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "font-score text-sm font-semibold",
                            passed ? "text-eligible" : "text-ineligible"
                          ),
                          children: PART_LABELS[key]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: PART_DESCRIPTIONS[key] }),
                    matched.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 pt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs text-muted-foreground", children: "Matched:" }),
                      matched.map((kw) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-score text-xs text-primary",
                          children: kw
                        },
                        kw
                      ))
                    ] }),
                    matched.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs text-muted-foreground italic", children: "No qualifying keywords detected in description." })
                  ]
                },
                key
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Score Breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-md border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Component" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2 text-right text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Value" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: scoreBreakdown.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: cn(
                    item.type === "=" ? "bg-secondary/20 font-semibold" : ""
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-sm text-foreground", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: cn(
                          "font-score text-sm tabular-nums",
                          item.type === "+" && "text-eligible",
                          item.type === "-" && "text-ineligible",
                          item.type === "=" && "text-foreground"
                        ),
                        children: [
                          item.type === "+" ? "+" : item.type === "-" ? "−" : "",
                          item.value.toFixed(1)
                        ]
                      }
                    ) })
                  ]
                },
                `score-${item.label}`
              )) })
            ] }) })
          ] }),
          riskFlags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Risk Assessment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskFlagBadge, { flags: riskFlags, compact: false })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Compliance Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: activity.ai_reasoning ?? activity.agent_reasoning ?? `This activity achieved a quantum-adjusted score of ${activity.quantum_adjusted_score.toFixed(1)}, 
                  qualifying as ${activity.eligibility_label === "eligible" ? "eligible for IRC §41 R&D credit" : activity.eligibility_label === "borderline" ? "borderline — additional documentation recommended" : "ineligible under IRC §41 criteria"}. ${[
              activity.four_part_test_result.permitted_purpose,
              activity.four_part_test_result.technological_in_nature,
              activity.four_part_test_result.elimination_of_uncertainty,
              activity.four_part_test_result.process_of_experimentation
            ].filter(Boolean).length} of 4 four-part test criteria were satisfied.` })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  IRSReasoningPage
};
