// JSON contract: { formId?: string } -> { form: Form6765Data, creditSummary: { totalQRE: number, estimatedCredit: number, period: string } }
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Hash,
  PlusCircle,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { SovereignTimestamp } from "../../components/SovereignTimestamp";
import {
  type Form6765Status,
  formStatusColor,
  formStatusLabel,
  useForm6765Local,
  useMyForms,
} from "../../hooks/use-form-6765";
import type { Form6765Data, Form6765Field } from "../../types";

// ─── Auto badge ───────────────────────────────────────────────────────────────

function AutoBadge({ auto }: { auto: boolean }) {
  return auto ? (
    <span className="inline-flex items-center rounded-full border border-eligible/30 bg-eligible/10 px-2 py-0.5 font-score text-xs text-eligible">
      Auto
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-score text-xs text-amber-400">
      Needs input
    </span>
  );
}

// ─── Inline editable field ─────────────────────────────────────────────────────

function InlineField({
  field,
  isTotal,
}: {
  field: Form6765Field;
  isTotal: boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(field.value ?? "");

  const displayVal = val !== "" ? val : null;

  return (
    <tr
      className={cn(
        "border-b border-border/50 transition-colors",
        isTotal && "bg-eligible/5",
      )}
      data-ocid={`form6765.field.${field.field_id}`}
    >
      <td className="py-2.5 px-3 font-score text-xs text-muted-foreground w-16">
        {field.field_id}
      </td>
      <td className="py-2.5 px-3 text-sm text-foreground">
        {field.field_label}
        {field.is_required && !field.is_auto_populated && (
          <span className="text-destructive ml-1">*</span>
        )}
      </td>
      <td className="py-2.5 px-3">
        {field.is_auto_populated ? (
          <span
            className={cn(
              "font-score tabular-nums",
              isTotal
                ? "text-base font-bold text-eligible"
                : "text-sm text-foreground",
            )}
          >
            {displayVal !== null
              ? `$${Number(displayVal).toLocaleString()}`
              : "—"}
          </span>
        ) : editing ? (
          <input
            type="text"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onBlur={() => setEditing(false)}
            className="bg-secondary/50 border border-border rounded px-2 py-0.5 font-score text-sm text-foreground w-full max-w-[120px] focus:outline-none focus:ring-1 focus:ring-primary"
            data-ocid={`form6765.field.${field.field_id}.input`}
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="font-score text-sm text-muted-foreground hover:text-foreground underline-offset-2 hover:underline"
            data-ocid={`form6765.field.${field.field_id}.edit_button`}
          >
            {displayVal !== null ? displayVal : "Click to enter"}
          </button>
        )}
      </td>
      <td className="py-2.5 px-3">
        <AutoBadge auto={field.is_auto_populated} />
      </td>
    </tr>
  );
}

// ─── Fields table ─────────────────────────────────────────────────────────────

function FieldsTable({
  title,
  fields,
  totalFieldId,
}: {
  title: string;
  fields: Form6765Field[];
  totalFieldId?: string;
}) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-secondary/30">
        <h3 className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {title}
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50">
              <th className="py-2 px-3 text-left font-score text-xs text-muted-foreground w-16">
                Field
              </th>
              <th className="py-2 px-3 text-left font-score text-xs text-muted-foreground">
                Label
              </th>
              <th className="py-2 px-3 text-left font-score text-xs text-muted-foreground">
                Value
              </th>
              <th className="py-2 px-3 text-left font-score text-xs text-muted-foreground">
                Source
              </th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field) => (
              <InlineField
                key={field.field_id}
                field={field}
                isTotal={field.field_id === totalFieldId}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function FormStatusBadge({ status }: { status: Form6765Status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold",
        formStatusColor(status),
      )}
    >
      {formStatusLabel(status)}
    </span>
  );
}

// ─── Credit highlight ─────────────────────────────────────────────────────────

function CreditHighlight({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col">
      <span className="font-score text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span className="font-score text-2xl font-bold text-eligible tabular-nums">
        {value}
      </span>
      {sub && (
        <span className="font-score text-xs text-muted-foreground">{sub}</span>
      )}
    </div>
  );
}

// ─── Narrative panel ──────────────────────────────────────────────────────────

function NarrativePanel({ narrative }: { narrative: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-lg border border-border bg-card overflow-hidden"
      data-ocid="form6765.narrative_panel"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30 hover:bg-secondary/50 transition-colors"
        data-ocid="form6765.narrative_toggle"
        aria-expanded={open}
      >
        <span className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          View Narrative
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>
      {open && (
        <div className="p-4">
          <pre className="font-score text-xs text-foreground leading-relaxed whitespace-pre-wrap">
            {narrative}
          </pre>
        </div>
      )}
    </div>
  );
}

// ─── Form view ────────────────────────────────────────────────────────────────

function FormPreviewPanel({
  form,
  onExport,
}: {
  form: Form6765Data;
  onExport: () => void;
}) {
  const totalQRE = form.credit_computation.qre_breakdown.total_qre;
  const credit = form.credit_computation.computed_credit;
  const status =
    typeof form.status === "object"
      ? (Object.keys(form.status)[0] as Form6765Status)
      : form.status;

  return (
    <div className="space-y-5">
      {/* Quick summary card */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border border-primary/30 bg-primary/5 px-5 py-4"
        data-ocid="form6765.summary_card"
      >
        <CreditHighlight
          label="Total QRE"
          value={`$${totalQRE.toLocaleString()}`}
          sub="Qualified research expenditures"
        />
        <CreditHighlight
          label="Estimated Credit"
          value={`$${credit.toLocaleString()}`}
          sub="IRC §41 regular credit"
        />
        <div className="flex flex-col">
          <span className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Period
          </span>
          <span className="font-score text-sm font-semibold text-foreground mt-1">
            {form.period_start}
          </span>
          <span className="font-score text-xs text-muted-foreground">
            to {form.period_end}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Status
          </span>
          <FormStatusBadge status={status} />
          <SovereignTimestamp timestamp={form.generated_at} label="Generated" />
        </div>
      </div>

      {/* Part I */}
      <FieldsTable
        title="Part I — Regular Credit (Wages, Supplies, Contractors)"
        fields={form.part_one_fields}
        totalFieldId="1d"
      />

      {/* Part II */}
      <FieldsTable
        title="Part II — Alternative Simplified Credit"
        fields={form.part_two_fields}
        totalFieldId="9"
      />

      {/* Part III */}
      <FieldsTable
        title="Part III — Basic Research Payments"
        fields={form.part_three_fields}
      />

      {/* Part III net credit highlight */}
      <div
        className="flex flex-col items-start rounded-lg border-l-4 border-eligible bg-eligible/5 px-5 py-4"
        data-ocid="form6765.net_credit_highlight"
      >
        <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
          Net Credit (IRC §41)
        </p>
        <p className="font-score text-3xl font-bold text-eligible tabular-nums mt-1">
          ${credit.toLocaleString()}
        </p>
        <p className="font-score text-xs text-muted-foreground mt-0.5">
          Regular credit — 20% of QRE above base amount
        </p>
      </div>

      {/* Narrative */}
      <NarrativePanel narrative={form.narrative} />

      {/* Export button */}
      <div className="flex justify-end">
        <Button
          onClick={onExport}
          className="gap-2"
          data-ocid="form6765.export_pdf_button"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function Form6765PreviewPage() {
  const { data: backendForms = [], isLoading } = useMyForms();
  const { localForms, currentForm, setCurrentForm, exportPDF } =
    useForm6765Local();

  // Merge backend forms + any locally generated ones; prefer most recent
  const allForms = [...backendForms, ...localForms];
  const form: Form6765Data | null = currentForm ?? allForms[0] ?? null;

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div
          className="flex items-center justify-between gap-4"
          data-ocid="form6765_preview.header"
        >
          <div>
            <div className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" />
              <h1 className="font-score text-xl font-semibold text-foreground">
                Form 6765 Preview
              </h1>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              IRS Credit for Increasing Research Activities — structured field
              view
            </p>
          </div>
          {allForms.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="font-score text-xs text-muted-foreground">
                {allForms.length} form{allForms.length !== 1 ? "s" : ""}
              </span>
              <select
                className="bg-secondary/40 border border-border rounded px-2 py-1 font-score text-xs text-foreground"
                value={form?.id ?? ""}
                onChange={(e) => {
                  const found = allForms.find((f) => f.id === e.target.value);
                  if (found) setCurrentForm(found);
                }}
                data-ocid="form6765_preview.form_select"
                aria-label="Select form"
              >
                {allForms.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.period_start} → {f.period_end}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="space-y-4" data-ocid="form6765_preview.loading_state">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 rounded-lg border border-border bg-card animate-pulse"
              />
            ))}
          </div>
        )}

        {/* No form state */}
        {!isLoading && !form && (
          <div
            className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20 text-center"
            data-ocid="form6765_preview.empty_state"
          >
            <FileText className="w-10 h-10 text-muted-foreground mb-3" />
            <p className="font-score text-sm font-medium text-foreground">
              No Form 6765 found
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Generate a Form 6765 first to preview it here.
            </p>
            <Link to="/form-6765" data-ocid="form6765_preview.generate_link">
              <Button variant="outline" className="mt-4 gap-2">
                <PlusCircle className="w-4 h-4" />
                Generate Form 6765
              </Button>
            </Link>
          </div>
        )}

        {/* Form preview */}
        {!isLoading && form && (
          <FormPreviewPanel form={form} onExport={() => exportPDF(form)} />
        )}
      </div>
    </Layout>
  );
}
