import { type Form6765Data, type Form6765Field, Role } from "@/backend";
import { Layout } from "@/components/Layout";
import { SovereignTimestamp } from "@/components/SovereignTimestamp";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/use-auth";
import {
  Form6765Status,
  formStatusColor,
  formStatusLabel,
  useGenerateForm6765,
  useMarkFormReady,
  useMyForms,
} from "@/hooks/use-form-6765";
import { cn } from "@/lib/utils";
import {
  Atom,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Loader2,
} from "lucide-react";
import { useState } from "react";

const currentYear = new Date().getFullYear();

function FormStatusBadge({ status }: { status: Form6765Status }) {
  const cls = formStatusColor(status);
  const label = formStatusLabel(status);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-score font-medium tracking-wide",
        cls,
      )}
    >
      {label}
    </span>
  );
}

function AutoBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-1.5 py-0.5 text-[10px] font-score font-medium text-primary">
      Auto
    </span>
  );
}

function FieldsTable({ fields }: { fields: Form6765Field[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-secondary/40">
            <th className="px-3 py-2 text-left font-score text-muted-foreground">
              Field
            </th>
            <th className="px-3 py-2 text-left font-score text-muted-foreground">
              Value
            </th>
            <th className="px-3 py-2 text-left font-score text-muted-foreground">
              Source
            </th>
          </tr>
        </thead>
        <tbody>
          {fields.map((field) => (
            <tr
              key={field.field_id}
              className="border-b border-border last:border-0 hover:bg-secondary/20"
            >
              <td className="px-3 py-2.5 text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  {field.is_required && (
                    <span className="text-ineligible">*</span>
                  )}
                  {field.field_label}
                </span>
              </td>
              <td className="px-3 py-2.5">
                {field.value ? (
                  field.field_id === "total_qre" ||
                  field.field_id === "computed_credit" ||
                  field.field_id.includes("amount") ||
                  field.field_id.includes("wages") ||
                  field.field_id.includes("qre") ? (
                    <span className="font-score text-sm font-semibold text-foreground">
                      {field.value}
                    </span>
                  ) : (
                    <span className="text-foreground">{field.value}</span>
                  )
                ) : (
                  <span className="text-muted-foreground/50 italic">
                    {field.is_required ? "Requires input" : "Not provided"}
                  </span>
                )}
              </td>
              <td className="px-3 py-2.5">
                {field.is_auto_populated ? (
                  <AutoBadge />
                ) : (
                  <span className="text-muted-foreground/50">Manual</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CreditHighlight({ form }: { form: Form6765Data }) {
  const credit = form.credit_computation.computed_credit;
  return (
    <div className="mt-4 flex items-center justify-between rounded-lg border border-eligible/40 bg-eligible/10 px-4 py-3">
      <div>
        <p className="text-xs text-muted-foreground font-score uppercase tracking-widest">
          Estimated R&amp;D Tax Credit
        </p>
        <p className="font-score text-2xl font-bold text-eligible mt-0.5">
          ${credit.toFixed(2)}
        </p>
      </div>
      <CheckCircle2 className="w-8 h-8 text-eligible/60" />
    </div>
  );
}

type FormTab = "part1" | "part2" | "part3" | "narrative";

const TABS: { id: FormTab; label: string }[] = [
  { id: "part1", label: "Part I — QREs" },
  { id: "part2", label: "Part II — Credit" },
  { id: "part3", label: "Part III — Summary" },
  { id: "narrative", label: "Narrative" },
];

function FormPreviewPanel({
  form,
  onMarkReady,
  isAdmin,
  isMarking,
}: {
  form: Form6765Data;
  onMarkReady: () => void;
  isAdmin: boolean;
  isMarking: boolean;
}) {
  const [activeTab, setActiveTab] = useState<FormTab>("part1");

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
          2 — Form Preview
        </h2>
        <FormStatusBadge status={form.status} />
      </div>

      {/* Tabs */}
      <div
        data-ocid="form6765.tab_bar"
        className="flex gap-1 rounded-lg bg-secondary/40 p-1"
        role="tablist"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            data-ocid={`form6765.${tab.id}_tab`}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex-1 rounded-md px-2 py-1.5 text-xs font-score font-medium transition-smooth",
              activeTab === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div role="tabpanel">
        {activeTab === "part1" && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Qualified Research Expenses — wages, supplies, and contractor
              costs directly related to R&amp;D activities.
            </p>
            <FieldsTable fields={form.part_one_fields} />
            <div className="flex items-center justify-between rounded-md bg-secondary/60 px-4 py-2">
              <span className="text-xs font-score text-muted-foreground uppercase tracking-widest">
                Total QRE
              </span>
              <span className="font-score text-base font-bold text-foreground">
                $
                {form.credit_computation.qre_breakdown.total_qre.toLocaleString(
                  "en-US",
                  { minimumFractionDigits: 2 },
                )}
              </span>
            </div>
          </div>
        )}

        {activeTab === "part2" && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Credit computation based on current year QREs minus the base
              amount.
            </p>
            <FieldsTable fields={form.part_two_fields} />
            <div className="flex items-center justify-between rounded-md border border-eligible/40 bg-eligible/10 px-4 py-2">
              <span className="text-xs font-score text-eligible uppercase tracking-widest">
                Computed Credit
              </span>
              <span className="font-score text-base font-bold text-eligible">
                ${form.credit_computation.computed_credit.toFixed(2)}
              </span>
            </div>
          </div>
        )}

        {activeTab === "part3" && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Final credit summary after limitations and carryovers.
            </p>
            <FieldsTable fields={form.part_three_fields} />
            <CreditHighlight form={form} />
          </div>
        )}

        {activeTab === "narrative" && (
          <div className="space-y-3">
            <div className="rounded-md bg-secondary/30 border border-border px-4 py-3">
              <p className="text-xs text-muted-foreground mb-2">
                This narrative was generated from your activity data and is
                suitable for inclusion in your tax filing.
              </p>
              <pre className="font-score text-xs text-foreground whitespace-pre-wrap leading-relaxed">
                {form.narrative}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2 border-t border-border">
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-ocid="form6765.download_pdf_button"
          onClick={handleExportPDF}
          className="gap-2"
        >
          <Download className="w-3.5 h-3.5" />
          Download PDF
        </Button>
        {isAdmin && form.status === Form6765Status.draft && (
          <Button
            type="button"
            size="sm"
            data-ocid="form6765.mark_ready_button"
            onClick={onMarkReady}
            disabled={isMarking}
            className="gap-2"
          >
            {isMarking ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5" />
            )}
            Mark as Ready
          </Button>
        )}
      </div>
    </div>
  );
}

export function Form6765Page() {
  const { data: profile } = useProfile();
  const isAdmin = profile?.role === Role.admin;

  const [periodStart, setPeriodStart] = useState(`${currentYear}-01-01`);
  const [periodEnd, setPeriodEnd] = useState(`${currentYear}-12-31`);
  const [activeForm, setActiveForm] = useState<Form6765Data | null>(null);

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

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2">
            <Atom className="w-5 h-5 text-primary" />
            <h1 className="font-score text-2xl font-bold text-foreground">
              IRS Form 6765 — R&amp;D Tax Credit
            </h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Automated computation based on your approved R&amp;D activities.
            Generated narratives are grounded in deterministic IRC §41 data.
          </p>
        </div>

        {/* ── Section 1: Generate ── */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            1 — Generate Form
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="period-start"
                className="text-xs font-score text-muted-foreground"
              >
                Period Start
              </label>
              <input
                id="period-start"
                type="date"
                data-ocid="form6765.period_start_input"
                value={periodStart}
                onChange={(e) => setPeriodStart(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="period-end"
                className="text-xs font-score text-muted-foreground"
              >
                Period End
              </label>
              <input
                id="period-end"
                type="date"
                data-ocid="form6765.period_end_input"
                value={periodEnd}
                onChange={(e) => setPeriodEnd(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <Button
            type="button"
            data-ocid="form6765.generate_button"
            onClick={handleGenerate}
            disabled={generateMutation.isPending}
            className="gap-2"
          >
            {generateMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Computing QRE... generating narrative...
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                Generate Form 6765
              </>
            )}
          </Button>

          {generateMutation.isError && (
            <p
              data-ocid="form6765.error_state"
              className="text-xs text-ineligible"
            >
              {generateMutation.error?.message ?? "Failed to generate form."}
            </p>
          )}
        </div>

        {/* ── Section 2: Form Preview ── */}
        {activeForm && (
          <FormPreviewPanel
            form={activeForm}
            onMarkReady={handleMarkReady}
            isAdmin={isAdmin}
            isMarking={markReadyMutation.isPending}
          />
        )}

        {/* ── Section 3: My Forms ── */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Previous Forms
          </h2>

          {formsLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-10 rounded bg-secondary/40 animate-pulse"
                />
              ))}
            </div>
          ) : forms.length === 0 ? (
            <div
              data-ocid="form6765.forms_list.empty_state"
              className="flex flex-col items-center gap-2 py-10 text-center"
            >
              <FileText className="w-8 h-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">No forms yet.</p>
              <p className="text-xs text-muted-foreground/60">
                Generate your first Form 6765 above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-secondary/40">
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Period
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Generated
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Status
                    </th>
                    <th className="px-3 py-2 text-right font-score text-muted-foreground">
                      Credit Amount
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {forms.map((form, idx) => (
                    <tr
                      key={form.id}
                      data-ocid={`form6765.forms_list.item.${idx + 1}`}
                      className="border-b border-border last:border-0 hover:bg-secondary/20"
                    >
                      <td className="px-3 py-2.5 text-foreground">
                        {form.period_start}
                        {" → "}
                        {form.period_end}
                      </td>
                      <td className="px-3 py-2.5">
                        <SovereignTimestamp
                          timestamp={form.generated_at}
                          label=""
                        />
                      </td>
                      <td className="px-3 py-2.5">
                        <FormStatusBadge status={form.status} />
                      </td>
                      <td className="px-3 py-2.5 text-right font-score font-semibold text-eligible">
                        ${form.credit_computation.computed_credit.toFixed(2)}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            data-ocid={`form6765.forms_list.view_button.${idx + 1}`}
                            onClick={() => setActiveForm(form)}
                            className="h-6 px-2 text-xs gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            data-ocid={`form6765.forms_list.download_button.${idx + 1}`}
                            onClick={handleDownloadPDF}
                            className="h-6 px-2 text-xs gap-1"
                          >
                            <Download className="w-3 h-3" />
                            PDF
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
