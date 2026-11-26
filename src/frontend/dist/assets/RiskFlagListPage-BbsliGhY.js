import { m as createLucideIcon, u as useBackend, r as reactExports, c as useQuery, j as jsxRuntimeExports, L as Layout, al as Shield, G as Funnel, I as Input, aa as Check, e as cn, am as RiskSeverity, Q as EligibilityBadge, an as EligibilityLabel, S as SovereignTimestamp, B as Button, E as Eye, T as TriangleAlert } from "./index-Lg3DXElI.js";
import { R as RiskFlagBadge } from "./RiskFlagBadge-Pfmk8io1.js";
import { I as Info } from "./info-C8T7Gqmc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  [
    "path",
    {
      d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
      key: "1fd625"
    }
  ]
];
const OctagonAlert = createLucideIcon("octagon-alert", __iconNode);
const SEVERITY_CONFIG = {
  high: {
    label: "High",
    color: "text-destructive",
    bg: "bg-destructive/10 border-destructive/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(OctagonAlert, { className: "w-4 h-4" }),
    count_cls: "text-destructive"
  },
  medium: {
    label: "Medium",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4" }),
    count_cls: "text-amber-400"
  },
  low: {
    label: "Low",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/30",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4" }),
    count_cls: "text-primary"
  }
};
function normalizeSev(sev) {
  if (sev === "high") return RiskSeverity.high;
  if (sev === "medium") return RiskSeverity.medium;
  return RiskSeverity.low;
}
function topSeverity(flags) {
  if (flags.some((f) => String(f.severity) === "high")) return "high";
  if (flags.some((f) => String(f.severity) === "medium")) return "medium";
  return "low";
}
function SeverityCounter({
  severity,
  count,
  active,
  onClick
}) {
  const cfg = SEVERITY_CONFIG[severity];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: cn(
        "flex items-center gap-2 rounded-lg border px-4 py-3 transition-colors text-left",
        active ? cfg.bg : "bg-card border-border hover:border-primary/40"
      ),
      "data-ocid": `risk_summary.${severity}_counter`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cfg.color, children: cfg.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "font-score text-xl font-bold tabular-nums",
                cfg.count_cls
              ),
              children: count
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-xs text-muted-foreground", children: [
            cfg.label,
            " risk"
          ] })
        ] })
      ]
    }
  );
}
function RiskItemCard({
  activity,
  isReviewed,
  onMarkReviewed
}) {
  var _a;
  const flags = (activity.ai_risk_flags ?? []).map((f) => ({
    severity: normalizeSev(String(f.severity)),
    description: f.description
  }));
  const remediation = ((_a = activity.ai_suggestions) == null ? void 0 : _a[0]) ?? "";
  const sev = flags.length > 0 ? topSeverity(flags) : "low";
  const sevCfg = SEVERITY_CONFIG[sev];
  typeof activity.status === "object" ? Object.keys(activity.status)[0] : String(activity.status);
  const eligKey = typeof activity.eligibility_label === "object" ? Object.keys(
    activity.eligibility_label
  )[0] : String(activity.eligibility_label);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "rounded-lg border bg-card p-5 space-y-4 transition-colors",
        isReviewed ? "opacity-60 border-border" : "border-border hover:border-primary/40"
      ),
      "data-ocid": `risk_item.${activity.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-medium text-foreground truncate",
                title: activity.title,
                children: activity.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                EligibilityBadge,
                {
                  label: EligibilityLabel[eligKey] ?? EligibilityLabel.ineligible,
                  size: "sm"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-score text-xs",
                    sevCfg.bg,
                    sevCfg.color
                  ),
                  children: [
                    sevCfg.icon,
                    sevCfg.label
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground", children: [
                activity.hours_spent,
                "h"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SovereignTimestamp, { timestamp: activity.created_at, label: "" })
        ] }),
        flags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Risk Flags" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RiskFlagBadge, { flags })
        ] }),
        remediation && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 rounded-md bg-secondary/40 px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs text-primary shrink-0 mt-0.5", children: "→" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground", children: remediation })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `/mcp/activity/${activity.id}`,
              "data-ocid": `risk_item.${activity.id}.view_activity_link`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "gap-1.5 text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3.5 h-3.5" }),
                "View Activity"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: isReviewed ? "secondary" : "ghost",
              size: "sm",
              className: "gap-1.5 text-xs",
              onClick: () => onMarkReviewed(activity.id),
              "data-ocid": `risk_item.${activity.id}.mark_reviewed_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5" }),
                isReviewed ? "Reviewed ✓" : "Mark Reviewed"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function RiskFlagListPage() {
  const { actor, isFetching } = useBackend();
  const [severityFilter, setSeverityFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const [reviewed, setReviewed] = reactExports.useState(/* @__PURE__ */ new Set());
  const [showReviewed, setShowReviewed] = reactExports.useState(false);
  const { data: allActivities = [], isLoading } = useQuery({
    queryKey: ["activities", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.admin_list_activities(null, null, null);
    },
    enabled: !!actor && !isFetching
  });
  const riskActivities = reactExports.useMemo(
    () => allActivities.filter(
      (a) => a.ai_risk_flags && a.ai_risk_flags.length > 0
    ),
    [allActivities]
  );
  const highCount = riskActivities.filter(
    (a) => a.ai_risk_flags.some((f) => normalizeSev(String(f.severity)) === "high")
  ).length;
  const medCount = riskActivities.filter(
    (a) => !a.ai_risk_flags.some(
      (f) => normalizeSev(String(f.severity)) === "high"
    ) && a.ai_risk_flags.some(
      (f) => normalizeSev(String(f.severity)) === "medium"
    )
  ).length;
  const lowCount = riskActivities.length - highCount - medCount;
  const filtered = reactExports.useMemo(() => {
    return riskActivities.filter((a) => {
      const flags = a.ai_risk_flags;
      const sev = topSeverity(
        flags.map((f) => ({
          severity: normalizeSev(String(f.severity)),
          description: f.description
        }))
      );
      if (severityFilter !== "all" && sev !== severityFilter) return false;
      if (!showReviewed && reviewed.has(a.id)) return false;
      if (search && !a.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [riskActivities, severityFilter, reviewed, showReviewed, search]);
  const toggleReviewed = (id) => {
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-6xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start justify-between gap-4",
        "data-ocid": "risk_list.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-xl font-semibold text-foreground", children: "Risk Assessment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Activities with AI-detected risk flags requiring attention" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-7 h-7 text-muted-foreground shrink-0 mt-1" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", "data-ocid": "risk_list.summary", children: ["high", "medium", "low"].map((sev) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      SeverityCounter,
      {
        severity: sev,
        count: sev === "high" ? highCount : sev === "medium" ? medCount : lowCount,
        active: severityFilter === sev,
        onClick: () => setSeverityFilter((cur) => cur === sev ? "all" : sev)
      },
      sev
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-4 py-3",
        "data-ocid": "risk_list.filter_bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search by title…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "h-8 max-w-[220px] bg-secondary/40",
              "data-ocid": "risk_list.search_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowReviewed((v) => !v),
              className: cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-score text-xs transition-colors",
                showReviewed ? "bg-primary/15 border-primary/40 text-primary" : "border-border text-muted-foreground hover:border-primary/40"
              ),
              "data-ocid": "risk_list.reviewed_toggle",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }),
                "Show reviewed"
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-score text-xs text-muted-foreground", children: [
            filtered.length,
            " item",
            filtered.length !== 1 ? "s" : ""
          ] })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 gap-4",
        "data-ocid": "risk_list.loading_state",
        children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-36 rounded-lg border border-border bg-card animate-pulse"
          },
          i
        ))
      }
    ),
    !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center",
        "data-ocid": "risk_list.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-10 h-10 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-medium text-foreground", children: "No risk flags found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: riskActivities.length === 0 ? "All activities are clean — no risk flags detected." : "No items match the current filters." })
        ]
      }
    ),
    !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 gap-4",
        "data-ocid": "risk_list.card_list",
        children: filtered.map((activity) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          RiskItemCard,
          {
            activity,
            isReviewed: reviewed.has(activity.id),
            onMarkReviewed: toggleReviewed
          },
          activity.id
        ))
      }
    )
  ] }) });
}
export {
  RiskFlagListPage
};
