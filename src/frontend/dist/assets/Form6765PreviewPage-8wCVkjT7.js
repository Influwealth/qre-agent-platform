import { j as jsxRuntimeExports, L as Layout, ac as Hash, F as FileText, a4 as Link, B as Button, ad as CirclePlus, S as SovereignTimestamp, D as Download, e as cn, r as reactExports, U as ChevronUp, V as ChevronDown } from "./index-Lg3DXElI.js";
import { b as useMyForms, d as useForm6765Local, c as formStatusLabel, f as formStatusColor } from "./use-form-6765-DDbQIjZg.js";
function AutoBadge({ auto }) {
  return auto ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-eligible/30 bg-eligible/10 px-2 py-0.5 font-score text-xs text-eligible", children: "Auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-score text-xs text-amber-400", children: "Needs input" });
}
function InlineField({
  field,
  isTotal
}) {
  const [editing, setEditing] = reactExports.useState(false);
  const [val, setVal] = reactExports.useState(field.value ?? "");
  const displayVal = val !== "" ? val : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: cn(
        "border-b border-border/50 transition-colors",
        isTotal && "bg-eligible/5"
      ),
      "data-ocid": `form6765.field.${field.field_id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-3 font-score text-xs text-muted-foreground w-16", children: field.field_id }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 px-3 text-sm text-foreground", children: [
          field.field_label,
          field.is_required && !field.is_auto_populated && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-1", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-3", children: field.is_auto_populated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "font-score tabular-nums",
              isTotal ? "text-base font-bold text-eligible" : "text-sm text-foreground"
            ),
            children: displayVal !== null ? `$${Number(displayVal).toLocaleString()}` : "—"
          }
        ) : editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: val,
            onChange: (e) => setVal(e.target.value),
            onBlur: () => setEditing(false),
            className: "bg-secondary/50 border border-border rounded px-2 py-0.5 font-score text-sm text-foreground w-full max-w-[120px] focus:outline-none focus:ring-1 focus:ring-primary",
            "data-ocid": `form6765.field.${field.field_id}.input`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setEditing(true),
            className: "font-score text-sm text-muted-foreground hover:text-foreground underline-offset-2 hover:underline",
            "data-ocid": `form6765.field.${field.field_id}.edit_button`,
            children: displayVal !== null ? displayVal : "Click to enter"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AutoBadge, { auto: field.is_auto_populated }) })
      ]
    }
  );
}
function FieldsTable({
  title,
  fields,
  totalFieldId
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border bg-secondary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: title }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-score text-xs text-muted-foreground w-16", children: "Field" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-score text-xs text-muted-foreground", children: "Label" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-score text-xs text-muted-foreground", children: "Value" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-3 text-left font-score text-xs text-muted-foreground", children: "Source" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: fields.map((field) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        InlineField,
        {
          field,
          isTotal: field.field_id === totalFieldId
        },
        field.field_id
      )) })
    ] }) })
  ] });
}
function FormStatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold",
        formStatusColor(status)
      ),
      children: formStatusLabel(status)
    }
  );
}
function CreditHighlight({
  label,
  value,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-2xl font-bold text-eligible tabular-nums", children: value }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs text-muted-foreground", children: sub })
  ] });
}
function NarrativePanel({ narrative }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-border bg-card overflow-hidden",
      "data-ocid": "form6765.narrative_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setOpen((v) => !v),
            className: "w-full flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30 hover:bg-secondary/50 transition-colors",
            "data-ocid": "form6765.narrative_toggle",
            "aria-expanded": open,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "View Narrative" }),
              open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
            ]
          }
        ),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "font-score text-xs text-foreground leading-relaxed whitespace-pre-wrap", children: narrative }) })
      ]
    }
  );
}
function FormPreviewPanel({
  form,
  onExport
}) {
  const totalQRE = form.credit_computation.qre_breakdown.total_qre;
  const credit = form.credit_computation.computed_credit;
  const status = typeof form.status === "object" ? Object.keys(form.status)[0] : form.status;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border border-primary/30 bg-primary/5 px-5 py-4",
        "data-ocid": "form6765.summary_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CreditHighlight,
            {
              label: "Total QRE",
              value: `$${totalQRE.toLocaleString()}`,
              sub: "Qualified research expenditures"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CreditHighlight,
            {
              label: "Estimated Credit",
              value: `$${credit.toLocaleString()}`,
              sub: "IRC §41 regular credit"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Period" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-sm font-semibold text-foreground mt-1", children: form.period_start }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground", children: [
              "to ",
              form.period_end
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormStatusBadge, { status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SovereignTimestamp, { timestamp: form.generated_at, label: "Generated" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FieldsTable,
      {
        title: "Part I — Regular Credit (Wages, Supplies, Contractors)",
        fields: form.part_one_fields,
        totalFieldId: "1d"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FieldsTable,
      {
        title: "Part II — Alternative Simplified Credit",
        fields: form.part_two_fields,
        totalFieldId: "9"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FieldsTable,
      {
        title: "Part III — Basic Research Payments",
        fields: form.part_three_fields
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-start rounded-lg border-l-4 border-eligible bg-eligible/5 px-5 py-4",
        "data-ocid": "form6765.net_credit_highlight",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Net Credit (IRC §41)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-score text-3xl font-bold text-eligible tabular-nums mt-1", children: [
            "$",
            credit.toLocaleString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-xs text-muted-foreground mt-0.5", children: "Regular credit — 20% of QRE above base amount" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NarrativePanel, { narrative: form.narrative }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: onExport,
        className: "gap-2",
        "data-ocid": "form6765.export_pdf_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
          "Export PDF"
        ]
      }
    ) })
  ] });
}
function Form6765PreviewPage() {
  const { data: backendForms = [], isLoading } = useMyForms();
  const { localForms, currentForm, setCurrentForm, exportPDF } = useForm6765Local();
  const allForms = [...backendForms, ...localForms];
  const form = currentForm ?? allForms[0] ?? null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-5xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-4",
        "data-ocid": "form6765_preview.header",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "w-5 h-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-xl font-semibold text-foreground", children: "Form 6765 Preview" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "IRS Credit for Increasing Research Activities — structured field view" })
          ] }),
          allForms.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-score text-xs text-muted-foreground", children: [
              allForms.length,
              " form",
              allForms.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                className: "bg-secondary/40 border border-border rounded px-2 py-1 font-score text-xs text-foreground",
                value: (form == null ? void 0 : form.id) ?? "",
                onChange: (e) => {
                  const found = allForms.find((f) => f.id === e.target.value);
                  if (found) setCurrentForm(found);
                },
                "data-ocid": "form6765_preview.form_select",
                "aria-label": "Select form",
                children: allForms.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: f.id, children: [
                  f.period_start,
                  " → ",
                  f.period_end
                ] }, f.id))
              }
            )
          ] })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "form6765_preview.loading_state", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-20 rounded-lg border border-border bg-card animate-pulse"
      },
      i
    )) }),
    !isLoading && !form && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20 text-center",
        "data-ocid": "form6765_preview.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-score text-sm font-medium text-foreground", children: "No Form 6765 found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Generate a Form 6765 first to preview it here." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/form-6765", "data-ocid": "form6765_preview.generate_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "mt-4 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-4 h-4" }),
            "Generate Form 6765"
          ] }) })
        ]
      }
    ),
    !isLoading && form && /* @__PURE__ */ jsxRuntimeExports.jsx(FormPreviewPanel, { form, onExport: () => exportPDF(form) })
  ] }) });
}
export {
  Form6765PreviewPage
};
