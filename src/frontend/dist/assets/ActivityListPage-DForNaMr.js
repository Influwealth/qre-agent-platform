import { m as createLucideIcon, u as useBackend, n as useNavigate, r as reactExports, c as useQuery, j as jsxRuntimeExports, L as Layout, X, G as Funnel, I as Input, H as Select, J as SelectTrigger, K as SelectValue, M as SelectContent, N as SelectItem, O as ActivityStatus, Q as EligibilityBadge, B as Button, E as Eye, U as ChevronUp, V as ChevronDown, e as cn } from "./index-Lg3DXElI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
];
const Scale = createLucideIcon("scale", __iconNode);
function getTopSeverity(flags) {
  if (!flags.length) return "none";
  if (flags.some((f) => f.severity === "high")) return "has_high";
  if (flags.some((f) => f.severity === "medium")) return "has_medium";
  return "any";
}
function RiskCount({ flags }) {
  if (!flags.length)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-score", children: "—" });
  const sev = getTopSeverity(flags);
  const cls = sev === "has_high" ? "bg-ineligible text-ineligible border-ineligible" : sev === "has_medium" ? "bg-borderline text-borderline border-borderline" : "bg-primary/15 text-primary border-primary/30";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-score text-xs font-semibold",
        cls
      ),
      children: [
        flags.length,
        " ",
        flags.length === 1 ? "risk" : "risks"
      ]
    }
  );
}
function StatusBadge({ status }) {
  const map = {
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
  const cfg = map[status] ?? map[ActivityStatus.draft];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-score text-xs font-medium",
        cfg.cls
      ),
      children: cfg.label
    }
  );
}
function SortHeader({
  col,
  label,
  sort,
  onSort
}) {
  const active = sort.key === col;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSort(col),
      className: "flex items-center gap-1 text-xs font-score uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors",
      children: [
        label,
        active ? sort.dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "w-3 h-3 opacity-40" })
      ]
    }
  );
}
function ActivityListPage() {
  var _a;
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const [dateStart, setDateStart] = reactExports.useState("");
  const [dateEnd, setDateEnd] = reactExports.useState("");
  const [projectId, setProjectId] = reactExports.useState("all");
  const [riskLevel, setRiskLevel] = reactExports.useState("any");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState({
    key: "date",
    dir: "desc"
  });
  const { data: activities = [], isLoading: loadingActs } = useQuery({
    queryKey: ["activities", "list_my"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_activities(null, null);
    },
    enabled: !!actor && !isFetching
  });
  const { data: programs = [] } = useQuery({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_programs();
    },
    enabled: !!actor && !isFetching
  });
  const activeFilters = [];
  if (dateStart) activeFilters.push(`From: ${dateStart}`);
  if (dateEnd) activeFilters.push(`To: ${dateEnd}`);
  if (projectId !== "all")
    activeFilters.push(
      `Program: ${((_a = programs.find((p) => p.id === projectId)) == null ? void 0 : _a.name) ?? projectId}`
    );
  if (riskLevel !== "any")
    activeFilters.push(`Risk: ${riskLevel.replace("has_", "Has ")}`);
  if (statusFilter !== "all") activeFilters.push(`Status: ${statusFilter}`);
  const clearFilters = () => {
    setDateStart("");
    setDateEnd("");
    setProjectId("all");
    setRiskLevel("any");
    setStatusFilter("all");
  };
  const toggleSort = (key) => setSort(
    (s) => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" }
  );
  const filtered = reactExports.useMemo(() => {
    return activities.filter((a) => {
      if (dateStart && a.start_date < dateStart) return false;
      if (dateEnd && a.start_date > dateEnd) return false;
      if (projectId !== "all" && a.program_id !== projectId) return false;
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (riskLevel === "none" && a.ai_risk_flags.length > 0) return false;
      if (riskLevel === "has_high" && !a.ai_risk_flags.some((f) => f.severity === "high"))
        return false;
      if (riskLevel === "has_medium" && !a.ai_risk_flags.some((f) => f.severity === "medium"))
        return false;
      return true;
    }).sort((a, b) => {
      const mul = sort.dir === "asc" ? 1 : -1;
      if (sort.key === "hours") return (a.hours_spent - b.hours_spent) * mul;
      if (sort.key === "score")
        return (a.quantum_adjusted_score - b.quantum_adjusted_score) * mul;
      return a.start_date.localeCompare(b.start_date) * mul;
    });
  }, [
    activities,
    dateStart,
    dateEnd,
    projectId,
    statusFilter,
    riskLevel,
    sort
  ]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "mcp.activity_list.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-lg font-bold text-foreground tracking-tight", children: "Activity List" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "MCP-UI · IRC §41 classified activities" })
      ] }),
      activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: clearFilters,
          className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors",
          "data-ocid": "mcp.activity_list.clear_filters",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
            " Clear Filters"
          ]
        }
      )
    ] }),
    activeFilters.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: activeFilters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-score text-xs text-primary",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-2.5 h-2.5" }),
          f
        ]
      },
      f
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5 rounded-lg border border-border bg-card p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "filter-date-start",
            className: "text-xs font-score uppercase tracking-widest text-muted-foreground",
            children: "Start Date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "filter-date-start",
            type: "date",
            value: dateStart,
            onChange: (e) => setDateStart(e.target.value),
            className: "bg-background h-8 text-xs font-score",
            "data-ocid": "mcp.activity_list.filter_date_start"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "filter-date-end",
            className: "text-xs font-score uppercase tracking-widest text-muted-foreground",
            children: "End Date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "filter-date-end",
            type: "date",
            value: dateEnd,
            onChange: (e) => setDateEnd(e.target.value),
            className: "bg-background h-8 text-xs font-score",
            "data-ocid": "mcp.activity_list.filter_date_end"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "filter-program",
            className: "text-xs font-score uppercase tracking-widest text-muted-foreground",
            children: "Program"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: projectId, onValueChange: setProjectId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "bg-background h-8 text-xs",
              "data-ocid": "mcp.activity_list.filter_program",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Programs" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Programs" }),
            programs.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.id, children: p.name }, p.id))
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "filter-risk",
            className: "text-xs font-score uppercase tracking-widest text-muted-foreground",
            children: "Risk Level"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: riskLevel,
            onValueChange: (v) => setRiskLevel(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "bg-background h-8 text-xs",
                  "data-ocid": "mcp.activity_list.filter_risk",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "any", children: "Any" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "none", children: "No Flags" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "has_high", children: "Has High Risk" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "has_medium", children: "Has Medium Risk" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "filter-status",
            className: "text-xs font-score uppercase tracking-widest text-muted-foreground",
            children: "Status"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: statusFilter, onValueChange: setStatusFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "bg-background h-8 text-xs",
              "data-ocid": "mcp.activity_list.filter_status",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ActivityStatus.draft, children: "Draft" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ActivityStatus.submitted, children: "Submitted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ActivityStatus.approved, children: "Approved" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: ActivityStatus.rejected, children: "Rejected" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "border-b border-border bg-secondary/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Activity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Project" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SortHeader,
            {
              col: "hours",
              label: "Hours",
              sort,
              onSort: toggleSort
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SortHeader,
            {
              col: "score",
              label: "Score",
              sort,
              onSort: toggleSort
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Label" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "AI Flags" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-xs font-score uppercase tracking-widest text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: loadingActs ? ["a", "b", "c", "d", "e"].map((rowKey) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "animate-pulse", children: ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"].map(
          (colKey) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "px-4 py-3",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 rounded bg-secondary/50" })
            },
            `skel-cell-${rowKey}-${colKey}`
          )
        ) }, `skel-row-${rowKey}`)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "td",
          {
            colSpan: 8,
            className: "px-4 py-12 text-center",
            "data-ocid": "mcp.activity_list.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm text-muted-foreground", children: "No activities found." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: activeFilters.length > 0 ? "Try adjusting your filters." : "Log your first R&D activity to get started." })
            ]
          }
        ) }) : filtered.map((act, i) => {
          const prog = programs.find((p) => p.id === act.program_id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-secondary/30 transition-colors cursor-pointer",
              tabIndex: 0,
              onClick: () => navigate({
                to: "/mcp/activity/$id",
                params: { id: act.id }
              }),
              onKeyDown: (e) => e.key === "Enter" && navigate({
                to: "/mcp/activity/$id",
                params: { id: act.id }
              }),
              "data-ocid": `mcp.activity_list.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 max-w-[260px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: act.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-score", children: act.start_date })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: (prog == null ? void 0 : prog.name) ?? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-40", children: "—" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-score text-sm tabular-nums", children: act.hours_spent.toFixed(1) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-sm tabular-nums", children: [
                  "⚛ ",
                  act.quantum_adjusted_score.toFixed(1)
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EligibilityBadge,
                  {
                    label: act.eligibility_label,
                    size: "sm"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RiskCount, { flags: act.ai_risk_flags }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: act.status }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-end gap-1.5",
                    onClick: (e) => e.stopPropagation(),
                    onKeyDown: (e) => e.stopPropagation(),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "ghost",
                          className: "h-7 px-2 text-xs",
                          onClick: () => navigate({
                            to: "/mcp/activity/$id",
                            params: { id: act.id }
                          }),
                          "data-ocid": `mcp.activity_list.view_button.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3 mr-1" }),
                            "View"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          variant: "ghost",
                          className: "h-7 px-2 text-xs text-primary",
                          onClick: () => navigate({
                            to: "/mcp/irs-reasoning",
                            search: { activityId: act.id }
                          }),
                          "data-ocid": `mcp.activity_list.irs_button.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "w-3 h-3 mr-1" }),
                            "IRS"
                          ]
                        }
                      )
                    ]
                  }
                ) })
              ]
            },
            act.id
          );
        }) })
      ] }) }),
      !loadingActs && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border px-4 py-2 bg-secondary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-xs text-muted-foreground", children: [
        filtered.length,
        " of ",
        activities.length,
        " activities"
      ] }) })
    ] })
  ] }) });
}
export {
  ActivityListPage
};
