import { m as createLucideIcon, j as jsxRuntimeExports, e as cn, W as useParams, n as useNavigate, u as useBackend, c as useQuery, L as Layout, Y as Skeleton, B as Button, Z as ArrowLeft, S as SovereignTimestamp, _ as ActivityType, $ as FourPartTestDisplay, a0 as ScoreBadge, a1 as QuantumScoreDisplay, Q as EligibilityBadge, a2 as DecoherenceWarning, a3 as Tag, a4 as Link, a5 as AuditTrail, O as ActivityStatus } from "./index-Lg3DXElI.js";
import { R as RiskFlagBadge } from "./RiskFlagBadge-Pfmk8io1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
function AIReasoningBlock({
  reasoning,
  suggestions,
  riskFlags,
  isMock,
  loading = false
}) {
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "ai-reasoning-block space-y-3 animate-pulse",
        "data-ocid": "ai_reasoning.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-24 rounded bg-secondary/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-14 rounded bg-secondary/40" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-full rounded bg-secondary/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-5/6 rounded bg-secondary/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-4/6 rounded bg-secondary/40" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs text-muted-foreground", children: "Analyzing activity..." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "ai-reasoning-block space-y-4",
      "data-ocid": "ai_reasoning.block",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs font-semibold uppercase tracking-widest text-primary", children: "✦ AI Analysis" }),
          isMock && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "inline-flex items-center rounded border px-1.5 py-0.5",
                "border-border bg-secondary/60 font-score text-xs text-muted-foreground"
              ),
              "data-ocid": "ai_reasoning.mock_badge",
              children: "Mock"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", "data-ocid": "ai_reasoning.reasoning_section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Reasoning" }),
          reasoning ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: reasoning }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "No AI analysis available" })
        ] }),
        suggestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-1.5",
            "data-ocid": "ai_reasoning.suggestions_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Suggestions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: suggestions.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-1.5 text-sm text-foreground",
                  "data-ocid": `ai_reasoning.suggestion.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-score text-primary mt-0.5", children: "→" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: s })
                  ]
                },
                `sug-${s.slice(0, 20)}`
              )) })
            ]
          }
        ),
        riskFlags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-1.5",
            "data-ocid": "ai_reasoning.risk_flags_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Risk Flags" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(RiskFlagBadge, { flags: riskFlags })
            ]
          }
        )
      ]
    }
  );
}
function StatusBadge({ status }) {
  const cfg = {
    [ActivityStatus.draft]: {
      label: "Draft",
      cls: "bg-secondary text-muted-foreground border-border"
    },
    [ActivityStatus.submitted]: {
      label: "Submitted",
      cls: "bg-primary/15 text-primary border-primary/30"
    },
    [ActivityStatus.approved]: {
      label: "Approved",
      cls: "bg-eligible text-eligible border-eligible"
    },
    [ActivityStatus.rejected]: {
      label: "Rejected",
      cls: "bg-ineligible text-ineligible border-ineligible"
    }
  };
  const { label, cls } = cfg[status] ?? cfg[ActivityStatus.draft];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-score text-xs font-medium",
        cls
      ),
      children: label
    }
  );
}
function SectionHeader({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 pb-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children }) });
}
function DetailRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5 sm:flex-row sm:items-start sm:gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground shrink-0 sm:w-36", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-foreground", children })
  ] });
}
function ActivityDetailPanelPage() {
  const { id } = useParams({ from: "/mcp/activity/$id" });
  const navigate = useNavigate();
  const { actor, isFetching } = useBackend();
  const { data: activity, isLoading } = useQuery({
    queryKey: ["activity", id],
    queryFn: async () => {
      if (!actor) return null;
      const all = await actor.list_my_activities(null, null);
      return all.find((a) => a.id === id) ?? null;
    },
    enabled: !!actor && !isFetching
  });
  const { data: experiments = [] } = useQuery({
    queryKey: ["experiments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_experiments();
    },
    enabled: !!actor && !isFetching
  });
  const linkedExperiments = experiments.filter(
    (e) => e.linked_activity_id === id
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" })
    ] }) });
  }
  if (!activity) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-6 flex flex-col items-center justify-center py-20",
        "data-ocid": "mcp.activity_detail.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm text-muted-foreground", children: "Activity not found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "mt-4",
              onClick: () => navigate({ to: "/mcp/activities" }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                "Back to list"
              ]
            }
          )
        ]
      }
    ) });
  }
  const riskFlags = activity.ai_risk_flags.map(
    (f) => ({
      severity: f.severity,
      description: f.description
    })
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mcp-ui-panel p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "mcp.activity_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "-ml-2",
            onClick: () => navigate({ to: "/mcp/activities" }),
            "data-ocid": "mcp.activity_detail.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
              "Activity List"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-semibold text-foreground leading-tight", children: activity.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: activity.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SovereignTimestamp, { timestamp: activity.created_at, label: "Created" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Activity Details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-relaxed", children: activity.description }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Type", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs", children: activity.activity_type === ActivityType.retroactive ? "Retroactive" : "Ongoing" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Dates", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs tabular-nums", children: [
            activity.start_date,
            activity.end_date ? ` → ${activity.end_date}` : " (ongoing)"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "Hours", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-sm tabular-nums font-semibold", children: [
            activity.hours_spent.toFixed(1),
            " hrs"
          ] }) }),
          (activity.wages != null || activity.supplies != null || activity.contractors != null) && /* @__PURE__ */ jsxRuntimeExports.jsx(DetailRow, { label: "QRE Costs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 font-score text-xs", children: [
            activity.wages != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Wages: $",
              activity.wages.toLocaleString()
            ] }),
            activity.supplies != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Supplies: $",
              activity.supplies.toLocaleString()
            ] }),
            activity.contractors != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Contractors: $",
              activity.contractors.toLocaleString()
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "IRC §41 Four-Part Test" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FourPartTestDisplay, { result: activity.four_part_test_result })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Classification Scores" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Classical Score" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ScoreBadge,
                {
                  score: activity.eligibility_score,
                  label: activity.eligibility_label
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuantumScoreDisplay,
              {
                score: activity.quantum_adjusted_score,
                label: activity.eligibility_label
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EligibilityBadge, { label: activity.eligibility_label }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            DecoherenceWarning,
            {
              quantumScore: activity.quantum_adjusted_score,
              hoursSpent: activity.hours_spent
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "AI Analysis" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AIReasoningBlock,
            {
              reasoning: activity.ai_reasoning ?? activity.agent_reasoning,
              suggestions: activity.ai_suggestions,
              riskFlags,
              isMock: false
            }
          )
        ] }),
        activity.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Tags" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: activity.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-score text-xs text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-2.5 h-2.5" }),
                tag
              ]
            },
            tag
          )) })
        ] }),
        linkedExperiments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Linked Experiments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: linkedExperiments.map((exp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/experiments",
              className: "flex items-center justify-between rounded-md px-3 py-2 bg-secondary/40 hover:bg-secondary/60 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
                  exp.hypothesis.slice(0, 80),
                  "…"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 shrink-0 text-muted-foreground" })
              ]
            },
            exp.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Audit Trail (last 5)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AuditTrail, { entityId: id })
        ] }),
        activity.admin_notes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { children: "Admin Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: activity.admin_notes })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => navigate({ to: "/mcp/irs-reasoning", search: { activityId: id } }),
            "data-ocid": "mcp.activity_detail.irs_button",
            children: "View IRS Analysis"
          }
        ) })
      ]
    }
  ) });
}
export {
  ActivityDetailPanelPage
};
