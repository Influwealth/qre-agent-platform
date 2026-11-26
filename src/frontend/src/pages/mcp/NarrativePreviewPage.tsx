import type { Form6765Data } from "@/backend";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useBackend } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Copy, FileText, Info } from "lucide-react";
// JSON contract: { period: { start, end } } -> { narrative: string, activityCount: number, totalHours: number, totalQRE: number }
import { useCallback, useState } from "react";
import { toast } from "sonner";

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-center">
      <p className="font-score text-lg font-bold text-foreground tabular-nums">
        {value}
      </p>
      <p className="font-score text-xs text-muted-foreground uppercase tracking-widest mt-0.5">
        {label}
      </p>
    </div>
  );
}

function FormStatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { label: string; cls: string }> = {
    draft: {
      label: "Draft",
      cls: "bg-secondary text-muted-foreground border-border",
    },
    ready: { label: "Ready", cls: "bg-eligible text-eligible border-eligible" },
    submitted: {
      label: "Submitted",
      cls: "bg-primary/15 text-primary border-primary/30",
    },
  };
  const { label, cls } = cfg[status] ?? cfg.draft;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-medium",
        cls,
      )}
    >
      {label}
    </span>
  );
}

export function NarrativePreviewPage() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const today = new Date();
  const [periodStart, setPeriodStart] = useState(
    `${today.getFullYear()}-01-01`,
  );
  const [periodEnd, setPeriodEnd] = useState(`${today.getFullYear()}-12-31`);
  const [annotation, setAnnotation] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeFormId, setActiveFormId] = useState<string | null>(null);

  // Load existing forms to find one for the current period
  const { data: existingForms = [] } = useQuery<Form6765Data[]>({
    queryKey: ["forms-6765"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_forms();
    },
    enabled: !!actor && !isFetching,
  });

  const matchedForm =
    existingForms.find(
      (f) => f.period_start === periodStart && f.period_end === periodEnd,
    ) ??
    (activeFormId ? existingForms.find((f) => f.id === activeFormId) : null);

  const generateMutation = useMutation<Form6765Data, Error>({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.generate_form_6765(periodStart, periodEnd);
    },
    onSuccess: (form) => {
      setActiveFormId(form.id);
      toast.success("Narrative generated", {
        description: `Form 6765 for ${periodStart} – ${periodEnd}`,
      });
    },
    onError: (err) => {
      toast.error("Failed to generate narrative", { description: err.message });
    },
  });

  const handleCopy = useCallback(async () => {
    if (!matchedForm) return;
    await navigator.clipboard.writeText(matchedForm.narrative);
    setCopied(true);
    toast.success("Narrative copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }, [matchedForm]);

  const wordCount = matchedForm
    ? matchedForm.narrative.split(/\s+/).filter(Boolean).length
    : 0;
  const charCount = matchedForm ? matchedForm.narrative.length : 0;

  // Estimate metrics from credit computation
  const activityCount = matchedForm
    ? Math.round(matchedForm.credit_computation.qre_breakdown.wages / 150 / 2) // estimate from wages
    : 0;
  const totalHours = matchedForm
    ? matchedForm.credit_computation.qre_breakdown.wages / 150
    : 0;
  const totalQRE = matchedForm
    ? matchedForm.credit_computation.qre_breakdown.total_qre
    : 0;

  return (
    <Layout>
      <div
        className="p-6 space-y-6 max-w-4xl mx-auto"
        data-ocid="mcp.narrative.page"
      >
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-score text-lg font-bold text-foreground tracking-tight">
              Research Narrative
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Form 6765 Part III — R&D Description
            </p>
          </div>
          {matchedForm && <FormStatusBadge status={matchedForm.status} />}
        </div>

        {/* Period selector */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Select Period
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label className="font-score text-xs uppercase tracking-widest text-muted-foreground">
                Period Start
              </Label>
              <Input
                type="date"
                value={periodStart}
                onChange={(e) => setPeriodStart(e.target.value)}
                className="bg-background font-score text-sm"
                data-ocid="mcp.narrative.period_start_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-score text-xs uppercase tracking-widest text-muted-foreground">
                Period End
              </Label>
              <Input
                type="date"
                value={periodEnd}
                onChange={(e) => setPeriodEnd(e.target.value)}
                className="bg-background font-score text-sm"
                data-ocid="mcp.narrative.period_end_input"
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={() => generateMutation.mutate()}
                disabled={generateMutation.isPending || !actor}
                className="w-full"
                data-ocid="mcp.narrative.generate_button"
              >
                {generateMutation.isPending
                  ? "Generating…"
                  : "Generate Narrative"}
              </Button>
            </div>
          </div>
        </div>

        {generateMutation.isPending && (
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        )}

        {matchedForm && !generateMutation.isPending && (
          <>
            {/* Metrics row */}
            <div className="grid grid-cols-3 gap-3">
              <MetricPill
                label="Est. Activities"
                value={String(activityCount || "—")}
              />
              <MetricPill
                label="Total Hours"
                value={totalHours > 0 ? totalHours.toFixed(0) : "—"}
              />
              <MetricPill
                label="Total QRE"
                value={totalQRE > 0 ? `$${totalQRE.toLocaleString()}` : "—"}
              />
            </div>

            {/* Narrative display */}
            <div className="rounded-lg border border-border bg-card p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Generated Narrative
                </p>
                <span className="font-score text-xs text-muted-foreground tabular-nums">
                  {wordCount}w / {charCount}c
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/20 px-3 py-2">
                <Info className="w-3.5 h-3.5 text-primary shrink-0" />
                <p className="font-score text-xs text-primary">
                  This narrative was auto-generated from your approved R&D
                  activities.
                </p>
              </div>
              <pre
                className="font-score text-sm text-foreground leading-relaxed whitespace-pre-wrap bg-background rounded-md border border-border p-4 overflow-auto max-h-[360px]"
                data-ocid="mcp.narrative.text_display"
              >
                {matchedForm.narrative}
              </pre>
            </div>

            {/* Annotation panel */}
            <div className="rounded-lg border border-border bg-card p-5 space-y-3">
              <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Annotations / Notes
              </p>
              <Textarea
                placeholder="Add notes or annotations to supplement the narrative (stored locally, not submitted)"
                value={annotation}
                onChange={(e) => setAnnotation(e.target.value)}
                rows={4}
                className="bg-background font-score text-sm resize-none"
                data-ocid="mcp.narrative.annotation_textarea"
              />
            </div>

            {/* Form 6765 Part III preview note */}
            <div className="rounded-lg border border-dashed border-border bg-secondary/20 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Form 6765 Part III Preview
                </p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Part III of IRS Form 6765 (Credit for Increasing Research
                Activities) requires a description of the research activities
                performed, the technology involved, and the uncertainty
                eliminated. The narrative above maps directly to these
                requirements. Line items in Part I (QRE wages, supplies,
                contracts) and Part II (base amount computation) are
                auto-populated from your activity data.
              </p>
              <div className="space-y-1 font-score text-xs">
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">
                    Part I Line 3
                  </span>{" "}
                  — Wages: $
                  {matchedForm.credit_computation.qre_breakdown.wages.toLocaleString()}
                </p>
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">
                    Part I Line 4
                  </span>{" "}
                  — Supplies: $
                  {matchedForm.credit_computation.qre_breakdown.supplies.toLocaleString()}
                </p>
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">
                    Part I Line 5
                  </span>{" "}
                  — Contract Research: $
                  {matchedForm.credit_computation.qre_breakdown.contractors.toLocaleString()}
                </p>
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">
                    Part I Line 17
                  </span>{" "}
                  — Total QRE: $
                  {matchedForm.credit_computation.qre_breakdown.total_qre.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Export buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                data-ocid="mcp.narrative.copy_button"
              >
                {copied ? (
                  <Check className="w-4 h-4 mr-2 text-eligible" />
                ) : (
                  <Copy className="w-4 h-4 mr-2" />
                )}
                {copied ? "Copied!" : "Copy to Clipboard"}
              </Button>
              <Button
                size="sm"
                onClick={() =>
                  navigate({
                    to: "/mcp/form-6765",
                    search: { periodStart, periodEnd },
                  })
                }
                data-ocid="mcp.narrative.use_in_form_button"
              >
                Use in Form 6765 <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </>
        )}

        {/* No form generated yet */}
        {!matchedForm && !generateMutation.isPending && (
          <div
            className="rounded-lg border border-border bg-card p-10 text-center space-y-3"
            data-ocid="mcp.narrative.empty_state"
          >
            <FileText className="w-8 h-8 mx-auto text-muted-foreground" />
            <p className="font-score text-sm font-semibold text-foreground">
              No narrative generated yet
            </p>
            <p className="text-xs text-muted-foreground">
              Select a period and click "Generate Narrative" to create your Form
              6765 R&D description.
            </p>
            <p className="text-xs text-muted-foreground">
              Or{" "}
              <Link
                to="/form-6765"
                className="text-primary hover:underline"
                data-ocid="mcp.narrative.go_to_form_link"
              >
                go to Form 6765
              </Link>{" "}
              to generate from there.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
