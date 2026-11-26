import { ae as usePatterns, r as reactExports, n as useNavigate, j as jsxRuntimeExports, L as Layout, B as Button, f as LoaderCircle, ao as Search, ap as Lightbulb, i as CircleCheck, X, P as Plus } from "./index-Lg3DXElI.js";
function estimateHours(insight) {
  if (insight.related_activity_ids.length === 0) return 8;
  return Math.round(insight.related_activity_ids.length * 6);
}
function suggestTags(insight) {
  const desc = insight.description.toLowerCase();
  const tags = [];
  if (desc.includes("ml") || desc.includes("inference") || desc.includes("model"))
    tags.push("ml", "ai-research");
  if (desc.includes("blockchain") || desc.includes("icp") || desc.includes("web3"))
    tags.push("blockchain", "web3");
  if (desc.includes("quantum")) tags.push("quantum");
  if (desc.includes("optimization") || desc.includes("latency"))
    tags.push("performance");
  if (desc.includes("algorithm")) tags.push("algorithm-design");
  if (tags.length === 0) tags.push("r-and-d");
  return tags.slice(0, 4);
}
function SuggestionCard({
  insight,
  index,
  onDismiss,
  onAccept
}) {
  const estHours = estimateHours(insight);
  const tags = suggestTags(insight);
  const confidencePct = Math.round(insight.confidence_score * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-border bg-card p-5 space-y-4",
      "data-ocid": `suggestion.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "w-4 h-4 text-emerald-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm leading-snug", children: insight.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground", children: [
                insight.time_window_start,
                " → ",
                insight.time_window_end
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground", children: [
                "~",
                estHours,
                "h est."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onDismiss(insight.id),
              className: "shrink-0 text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded",
              "aria-label": "Dismiss suggestion",
              "data-ocid": `suggestion.item.${index + 1}.dismiss_button`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 rounded-full bg-secondary overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full rounded-full bg-emerald-500",
              style: { width: `${confidencePct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs tabular-nums text-muted-foreground", children: [
            confidencePct,
            "% confidence"
          ] })
        ] }),
        tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "inline-flex items-center rounded-full bg-secondary/60 px-2.5 py-0.5 font-score text-xs text-muted-foreground",
            children: tag
          },
          tag
        )) }),
        insight.suggested_actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1", children: insight.suggested_actions.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-start gap-1.5 text-xs text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-primary mt-0.5 shrink-0", children: "→" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: a })
            ]
          },
          `action-${a}`
        )) }),
        insight.related_activity_ids.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score", children: "Related: " }),
          insight.related_activity_ids.slice(0, 3).map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            i > 0 && ", ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `/mcp/activity/${id}`,
                className: "text-primary hover:underline",
                "data-ocid": `suggestion.item.${index + 1}.related_link.${i + 1}`,
                children: [
                  id.slice(0, 8),
                  "…"
                ]
              }
            )
          ] }, id)),
          insight.related_activity_ids.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            " +",
            insight.related_activity_ids.length - 3,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white",
              onClick: () => onAccept(insight),
              "data-ocid": `suggestion.item.${index + 1}.accept_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                "Accept → Log Activity"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "gap-1.5 text-xs text-muted-foreground",
              onClick: () => onDismiss(insight.id),
              "data-ocid": `suggestion.item.${index + 1}.dismiss_secondary_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
                "Dismiss"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function MissingActivitySuggestionsPage() {
  const { insights, analyzing, runAnalysis, loadInsights } = usePatterns();
  const [dismissed, setDismissed] = reactExports.useState(/* @__PURE__ */ new Set());
  const hasLoaded = reactExports.useRef(false);
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      loadInsights();
    }
  }, [loadInsights]);
  const suggestions = insights.filter(
    (i) => i.pattern_type === "likely_missed" && !dismissed.has(i.id)
  );
  const handleDismiss = (id) => {
    setDismissed((prev) => /* @__PURE__ */ new Set([...prev, id]));
  };
  const handleAccept = (insight) => {
    const desc = insight.description;
    const tags = suggestTags(insight).join(",");
    navigate({
      to: "/activities/new",
      search: { prefill_description: desc, prefill_tags: tags }
    });
  };
  const totalDismissed = dismissed.size;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-4",
        "data-ocid": "missing_suggestions.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-xl font-semibold text-foreground", children: "Missing Activity Suggestions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Activities the AI agent thinks may be uncaptured based on your R&D patterns" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: runAnalysis,
              disabled: analyzing,
              variant: "outline",
              className: "gap-2 shrink-0",
              "data-ocid": "missing_suggestions.scan_button",
              children: [
                analyzing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                analyzing ? "Scanning..." : "Scan for Missing Activities"
              ]
            }
          )
        ]
      }
    ),
    (suggestions.length > 0 || totalDismissed > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "w-4 h-4 text-emerald-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-sm font-semibold text-foreground", children: suggestions.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
          "suggestion",
          suggestions.length !== 1 ? "s" : ""
        ] })
      ] }),
      totalDismissed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        totalDismissed,
        " dismissed"
      ] })
    ] }),
    analyzing && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "space-y-4",
        "data-ocid": "missing_suggestions.loading_state",
        children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-44 rounded-lg border border-border bg-card animate-pulse"
          },
          i
        ))
      }
    ),
    !analyzing && suggestions.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center",
        "data-ocid": "missing_suggestions.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-emerald-400 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-medium text-foreground", children: "No suggestions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: insights.length === 0 ? "Run a scan to find potential missing activities." : "All suggestions have been reviewed or dismissed." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: runAnalysis,
              variant: "outline",
              className: "mt-4 gap-2",
              disabled: analyzing,
              "data-ocid": "missing_suggestions.empty_scan_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                "Scan for Missing Activities"
              ]
            }
          )
        ]
      }
    ),
    !analyzing && suggestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "missing_suggestions.card_list", children: suggestions.map((insight, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuggestionCard,
      {
        insight,
        index: idx,
        onDismiss: handleDismiss,
        onAccept: handleAccept
      },
      insight.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Suggestions are generated by analyzing patterns in your approved and submitted activities. Accepting a suggestion navigates to the Log Activity form with the description pre-filled." })
  ] }) });
}
export {
  MissingActivitySuggestionsPage
};
