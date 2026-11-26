import { m as createLucideIcon, u as useBackend, n as useNavigate, r as reactExports, c as useQuery, b as useMutation, a8 as ue, j as jsxRuntimeExports, L as Layout, y as Label, I as Input, B as Button, Y as Skeleton, a9 as Textarea, F as FileText, aa as Check, ab as ArrowRight, a4 as Link, e as cn } from "./index-Lg3DXElI.js";
import { I as Info } from "./info-C8T7Gqmc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode);
function MetricPill({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-secondary/40 px-3 py-2 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-lg font-bold text-foreground tabular-nums", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs text-muted-foreground uppercase tracking-widest mt-0.5", children: label })
  ] });
}
function FormStatusBadge({ status }) {
  const cfg = {
    draft: {
      label: "Draft",
      cls: "bg-secondary text-muted-foreground border-border"
    },
    ready: { label: "Ready", cls: "bg-eligible text-eligible border-eligible" },
    submitted: {
      label: "Submitted",
      cls: "bg-primary/15 text-primary border-primary/30"
    }
  };
  const { label, cls } = cfg[status] ?? cfg.draft;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-medium",
        cls
      ),
      children: label
    }
  );
}
function NarrativePreviewPage() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();
  const today = /* @__PURE__ */ new Date();
  const [periodStart, setPeriodStart] = reactExports.useState(
    `${today.getFullYear()}-01-01`
  );
  const [periodEnd, setPeriodEnd] = reactExports.useState(`${today.getFullYear()}-12-31`);
  const [annotation, setAnnotation] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(false);
  const [activeFormId, setActiveFormId] = reactExports.useState(null);
  const { data: existingForms = [] } = useQuery({
    queryKey: ["forms-6765"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_forms();
    },
    enabled: !!actor && !isFetching
  });
  const matchedForm = existingForms.find(
    (f) => f.period_start === periodStart && f.period_end === periodEnd
  ) ?? (activeFormId ? existingForms.find((f) => f.id === activeFormId) : null);
  const generateMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.generate_form_6765(periodStart, periodEnd);
    },
    onSuccess: (form) => {
      setActiveFormId(form.id);
      ue.success("Narrative generated", {
        description: `Form 6765 for ${periodStart} – ${periodEnd}`
      });
    },
    onError: (err) => {
      ue.error("Failed to generate narrative", { description: err.message });
    }
  });
  const handleCopy = reactExports.useCallback(async () => {
    if (!matchedForm) return;
    await navigator.clipboard.writeText(matchedForm.narrative);
    setCopied(true);
    ue.success("Narrative copied to clipboard");
    setTimeout(() => setCopied(false), 2e3);
  }, [matchedForm]);
  const wordCount = matchedForm ? matchedForm.narrative.split(/\s+/).filter(Boolean).length : 0;
  const charCount = matchedForm ? matchedForm.narrative.length : 0;
  const activityCount = matchedForm ? Math.round(matchedForm.credit_computation.qre_breakdown.wages / 150 / 2) : 0;
  const totalHours = matchedForm ? matchedForm.credit_computation.qre_breakdown.wages / 150 : 0;
  const totalQRE = matchedForm ? matchedForm.credit_computation.qre_breakdown.total_qre : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "mcp.narrative.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-lg font-bold text-foreground tracking-tight", children: "Research Narrative" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Form 6765 Part III — R&D Description" })
          ] }),
          matchedForm && /* @__PURE__ */ jsxRuntimeExports.jsx(FormStatusBadge, { status: matchedForm.status })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Select Period" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Period Start" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: periodStart,
                  onChange: (e) => setPeriodStart(e.target.value),
                  className: "bg-background font-score text-sm",
                  "data-ocid": "mcp.narrative.period_start_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Period End" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: periodEnd,
                  onChange: (e) => setPeriodEnd(e.target.value),
                  className: "bg-background font-score text-sm",
                  "data-ocid": "mcp.narrative.period_end_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => generateMutation.mutate(),
                disabled: generateMutation.isPending || !actor,
                className: "w-full",
                "data-ocid": "mcp.narrative.generate_button",
                children: generateMutation.isPending ? "Generating…" : "Generate Narrative"
              }
            ) })
          ] })
        ] }),
        generateMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/6" })
        ] }),
        matchedForm && !generateMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricPill,
              {
                label: "Est. Activities",
                value: String(activityCount || "—")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricPill,
              {
                label: "Total Hours",
                value: totalHours > 0 ? totalHours.toFixed(0) : "—"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MetricPill,
              {
                label: "Total QRE",
                value: totalQRE > 0 ? `$${totalQRE.toLocaleString()}` : "—"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Generated Narrative" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground tabular-nums", children: [
                wordCount,
                "w / ",
                charCount,
                "c"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/20 px-3 py-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-3.5 h-3.5 text-primary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs text-primary", children: "This narrative was auto-generated from your approved R&D activities." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "pre",
              {
                className: "font-score text-sm text-foreground leading-relaxed whitespace-pre-wrap bg-background rounded-md border border-border p-4 overflow-auto max-h-[360px]",
                "data-ocid": "mcp.narrative.text_display",
                children: matchedForm.narrative
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Annotations / Notes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                placeholder: "Add notes or annotations to supplement the narrative (stored locally, not submitted)",
                value: annotation,
                onChange: (e) => setAnnotation(e.target.value),
                rows: 4,
                className: "bg-background font-score text-sm resize-none",
                "data-ocid": "mcp.narrative.annotation_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-dashed border-border bg-secondary/20 p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Form 6765 Part III Preview" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Part III of IRS Form 6765 (Credit for Increasing Research Activities) requires a description of the research activities performed, the technology involved, and the uncertainty eliminated. The narrative above maps directly to these requirements. Line items in Part I (QRE wages, supplies, contracts) and Part II (base amount computation) are auto-populated from your activity data." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 font-score text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Part I Line 3" }),
                " ",
                "— Wages: $",
                matchedForm.credit_computation.qre_breakdown.wages.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Part I Line 4" }),
                " ",
                "— Supplies: $",
                matchedForm.credit_computation.qre_breakdown.supplies.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Part I Line 5" }),
                " ",
                "— Contract Research: $",
                matchedForm.credit_computation.qre_breakdown.contractors.toLocaleString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: "Part I Line 17" }),
                " ",
                "— Total QRE: $",
                matchedForm.credit_computation.qre_breakdown.total_qre.toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handleCopy,
                "data-ocid": "mcp.narrative.copy_button",
                children: [
                  copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 mr-2 text-eligible" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4 mr-2" }),
                  copied ? "Copied!" : "Copy to Clipboard"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: () => navigate({
                  to: "/mcp/form-6765",
                  search: { periodStart, periodEnd }
                }),
                "data-ocid": "mcp.narrative.use_in_form_button",
                children: [
                  "Use in Form 6765 ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                ]
              }
            )
          ] })
        ] }),
        !matchedForm && !generateMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-border bg-card p-10 text-center space-y-3",
            "data-ocid": "mcp.narrative.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 mx-auto text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-semibold text-foreground", children: "No narrative generated yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: 'Select a period and click "Generate Narrative" to create your Form 6765 R&D description.' }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Or",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/form-6765",
                    className: "text-primary hover:underline",
                    "data-ocid": "mcp.narrative.go_to_form_link",
                    children: "go to Form 6765"
                  }
                ),
                " ",
                "to generate from there."
              ] })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  NarrativePreviewPage
};
