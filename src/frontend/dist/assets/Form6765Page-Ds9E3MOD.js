import { k as useProfile, R as Role, r as reactExports, j as jsxRuntimeExports, L as Layout, A as Atom, B as Button, f as LoaderCircle, F as FileText, S as SovereignTimestamp, E as Eye, D as Download, e as cn, l as Form6765Status, i as CircleCheck } from "./index-Lg3DXElI.js";
import { u as useGenerateForm6765, a as useMarkFormReady, b as useMyForms, f as formStatusColor, c as formStatusLabel } from "./use-form-6765-DDbQIjZg.js";
const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
function FormStatusBadge({ status }) {
  const cls = formStatusColor(status);
  const label = formStatusLabel(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-score font-medium tracking-wide",
        cls
      ),
      children: label
    }
  );
}
function AutoBadge() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[10px] font-score font-medium text-primary", children: "Auto" });
}
function FieldsTable({ fields }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-secondary/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Field" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Value" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Source" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: fields.map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "border-b border-border last:border-0 hover:bg-secondary/20",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            field.is_required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ineligible", children: "*" }),
            field.field_label
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: field.value ? field.field_id === "total_qre" || field.field_id === "computed_credit" || field.field_id.includes("amount") || field.field_id.includes("wages") || field.field_id.includes("qre") ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-sm font-semibold text-foreground", children: field.value }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: field.value }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50 italic", children: field.is_required ? "Requires input" : "Not provided" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: field.is_auto_populated ? /* @__PURE__ */ jsxRuntimeExports.jsx(AutoBadge, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "Manual" }) })
        ]
      },
      field.field_id
    )) })
  ] }) });
}
function CreditHighlight({ form }) {
  const credit = form.credit_computation.computed_credit;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between rounded-lg border border-eligible/40 bg-eligible/10 px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-score uppercase tracking-widest", children: "Estimated R&D Tax Credit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-2xl font-bold text-eligible mt-0.5", children: [
        "$",
        credit.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-eligible/60" })
  ] });
}
const TABS = [
  { id: "part1", label: "Part I — QREs" },
  { id: "part2", label: "Part II — Credit" },
  { id: "part3", label: "Part III — Summary" },
  { id: "narrative", label: "Narrative" }
];
function FormPreviewPanel({
  form,
  onMarkReady,
  isAdmin,
  isMarking
}) {
  const [activeTab, setActiveTab] = reactExports.useState("part1");
  const handleExportPDF = () => {
    window.print();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "2 — Form Preview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FormStatusBadge, { status: form.status })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "form6765.tab_bar",
        className: "flex gap-1 rounded-lg bg-secondary/40 p-1",
        role: "tablist",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === tab.id,
            "data-ocid": `form6765.${tab.id}_tab`,
            onClick: () => setActiveTab(tab.id),
            className: cn(
              "flex-1 rounded-md px-2 py-1.5 text-xs font-score font-medium transition-smooth",
              activeTab === tab.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            ),
            children: tab.label
          },
          tab.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "tabpanel", children: [
      activeTab === "part1" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Qualified Research Expenses — wages, supplies, and contractor costs directly related to R&D activities." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldsTable, { fields: form.part_one_fields }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md bg-secondary/60 px-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-score text-muted-foreground uppercase tracking-widest", children: "Total QRE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-base font-bold text-foreground", children: [
            "$",
            form.credit_computation.qre_breakdown.total_qre.toLocaleString(
              "en-US",
              { minimumFractionDigits: 2 }
            )
          ] })
        ] })
      ] }),
      activeTab === "part2" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Credit computation based on current year QREs minus the base amount." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldsTable, { fields: form.part_two_fields }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md border border-eligible/40 bg-eligible/10 px-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-score text-eligible uppercase tracking-widest", children: "Computed Credit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-base font-bold text-eligible", children: [
            "$",
            form.credit_computation.computed_credit.toFixed(2)
          ] })
        ] })
      ] }),
      activeTab === "part3" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Final credit summary after limitations and carryovers." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldsTable, { fields: form.part_three_fields }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditHighlight, { form })
      ] }),
      activeTab === "narrative" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-secondary/30 border border-border px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "This narrative was generated from your activity data and is suitable for inclusion in your tax filing." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "font-score text-xs text-foreground whitespace-pre-wrap leading-relaxed", children: form.narrative })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          "data-ocid": "form6765.download_pdf_button",
          onClick: handleExportPDF,
          className: "gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
            "Download PDF"
          ]
        }
      ),
      isAdmin && form.status === Form6765Status.draft && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          "data-ocid": "form6765.mark_ready_button",
          onClick: onMarkReady,
          disabled: isMarking,
          className: "gap-2",
          children: [
            isMarking ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
            "Mark as Ready"
          ]
        }
      )
    ] })
  ] });
}
function Form6765Page() {
  var _a;
  const { data: profile } = useProfile();
  const isAdmin = (profile == null ? void 0 : profile.role) === Role.admin;
  const [periodStart, setPeriodStart] = reactExports.useState(`${currentYear}-01-01`);
  const [periodEnd, setPeriodEnd] = reactExports.useState(`${currentYear}-12-31`);
  const [activeForm, setActiveForm] = reactExports.useState(null);
  const generateMutation = useGenerateForm6765();
  const markReadyMutation = useMarkFormReady();
  const { data: forms = [], isLoading: formsLoading } = useMyForms();
  const handleGenerate = async () => {
    const form = await generateMutation.mutateAsync({ periodStart, periodEnd });
    setActiveForm(form);
  };
  const handleMarkReady = async () => {
    if (!activeForm) return;
    const updated = await markReadyMutation.mutateAsync(activeForm.id);
    setActiveForm(updated);
  };
  const handleDownloadPDF = () => {
    window.print();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "w-5 h-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-2xl font-bold text-foreground", children: "IRS Form 6765 — R&D Tax Credit" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Automated computation based on your approved R&D activities. Generated narratives are grounded in deterministic IRC §41 data." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "1 — Generate Form" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "period-start",
              className: "text-xs font-score text-muted-foreground",
              children: "Period Start"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "period-start",
              type: "date",
              "data-ocid": "form6765.period_start_input",
              value: periodStart,
              onChange: (e) => setPeriodStart(e.target.value),
              className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "period-end",
              className: "text-xs font-score text-muted-foreground",
              children: "Period End"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "period-end",
              type: "date",
              "data-ocid": "form6765.period_end_input",
              value: periodEnd,
              onChange: (e) => setPeriodEnd(e.target.value),
              className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          "data-ocid": "form6765.generate_button",
          onClick: handleGenerate,
          disabled: generateMutation.isPending,
          className: "gap-2",
          children: generateMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
            "Computing QRE... generating narrative..."
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
            "Generate Form 6765"
          ] })
        }
      ),
      generateMutation.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          "data-ocid": "form6765.error_state",
          className: "text-xs text-ineligible",
          children: ((_a = generateMutation.error) == null ? void 0 : _a.message) ?? "Failed to generate form."
        }
      )
    ] }),
    activeForm && /* @__PURE__ */ jsxRuntimeExports.jsx(
      FormPreviewPanel,
      {
        form: activeForm,
        onMarkReady: handleMarkReady,
        isAdmin,
        isMarking: markReadyMutation.isPending
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Previous Forms" }),
      formsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-10 rounded bg-secondary/40 animate-pulse"
        },
        i
      )) }) : forms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "form6765.forms_list.empty_state",
          className: "flex flex-col items-center gap-2 py-10 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No forms yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60", children: "Generate your first Form 6765 above." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-secondary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Period" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Generated" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-score text-muted-foreground", children: "Credit Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: forms.map((form, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `form6765.forms_list.item.${idx + 1}`,
            className: "border-b border-border last:border-0 hover:bg-secondary/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-foreground", children: [
                form.period_start,
                " → ",
                form.period_end
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SovereignTimestamp,
                {
                  timestamp: form.generated_at,
                  label: ""
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormStatusBadge, { status: form.status }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2.5 text-right font-score font-semibold text-eligible", children: [
                "$",
                form.credit_computation.computed_credit.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    "data-ocid": `form6765.forms_list.view_button.${idx + 1}`,
                    onClick: () => setActiveForm(form),
                    className: "h-6 px-2 text-xs gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3" }),
                      "View"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    "data-ocid": `form6765.forms_list.download_button.${idx + 1}`,
                    onClick: handleDownloadPDF,
                    className: "h-6 px-2 text-xs gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                      "PDF"
                    ]
                  }
                )
              ] }) })
            ]
          },
          form.id
        )) })
      ] }) })
    ] })
  ] }) });
}
export {
  Form6765Page
};
