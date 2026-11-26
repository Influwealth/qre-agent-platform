import { ActivityStatus, ActivityType, type RiskSeverity } from "@/backend";
import { AIReasoningBlock } from "@/components/AIReasoningBlock";
import { AuditTrail } from "@/components/AuditTrail";
import { DecoherenceWarning } from "@/components/DecoherenceWarning";
import { EligibilityBadge } from "@/components/EligibilityBadge";
import { FourPartTestDisplay } from "@/components/FourPartTestDisplay";
import { Layout } from "@/components/Layout";
import { QuantumScoreDisplay } from "@/components/QuantumScoreDisplay";
import { ScoreBadge } from "@/components/ScoreBadge";
import { SovereignTimestamp } from "@/components/SovereignTimestamp";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useBackend } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { Experiment, RDActivity, RiskFlag } from "@/types";
// JSON contract: { activityId: string } -> { activity: RDActivity, llmResult: LLMAnalysisResult, auditEntries: AuditEntry[] }
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Tag } from "lucide-react";

function StatusBadge({ status }: { status: ActivityStatus }) {
  const cfg: Record<ActivityStatus, { label: string; cls: string }> = {
    [ActivityStatus.draft]: {
      label: "Draft",
      cls: "bg-secondary text-muted-foreground border-border",
    },
    [ActivityStatus.submitted]: {
      label: "Submitted",
      cls: "bg-primary/15 text-primary border-primary/30",
    },
    [ActivityStatus.approved]: {
      label: "Approved",
      cls: "bg-eligible text-eligible border-eligible",
    },
    [ActivityStatus.rejected]: {
      label: "Rejected",
      cls: "bg-ineligible text-ineligible border-ineligible",
    },
  };
  const { label, cls } = cfg[status] ?? cfg[ActivityStatus.draft];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-score text-xs font-medium",
        cls,
      )}
    >
      {label}
    </span>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 pb-2 border-b border-border">
      <span className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {children}
      </span>
    </div>
  );
}

function DetailRow({
  label,
  children,
}: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:gap-4">
      <span className="font-score text-xs uppercase tracking-widest text-muted-foreground shrink-0 sm:w-36">
        {label}
      </span>
      <div className="text-sm text-foreground">{children}</div>
    </div>
  );
}

export function ActivityDetailPanelPage() {
  const { id } = useParams({ from: "/mcp/activity/$id" });
  const navigate = useNavigate();
  const { actor, isFetching } = useBackend();

  const { data: activity, isLoading } = useQuery<RDActivity | null>({
    queryKey: ["activity", id],
    queryFn: async () => {
      if (!actor) return null;
      const all = await actor.list_my_activities(null, null);
      return all.find((a) => a.id === id) ?? null;
    },
    enabled: !!actor && !isFetching,
  });

  const { data: experiments = [] } = useQuery<Experiment[]>({
    queryKey: ["experiments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_experiments();
    },
    enabled: !!actor && !isFetching,
  });

  const linkedExperiments = experiments.filter(
    (e) => e.linked_activity_id === id,
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="p-6 space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </Layout>
    );
  }

  if (!activity) {
    return (
      <Layout>
        <div
          className="p-6 flex flex-col items-center justify-center py-20"
          data-ocid="mcp.activity_detail.empty_state"
        >
          <p className="font-score text-sm text-muted-foreground">
            Activity not found.
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-4"
            onClick={() => navigate({ to: "/mcp/activities" })}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to list
          </Button>
        </div>
      </Layout>
    );
  }

  const riskFlags = activity.ai_risk_flags.map(
    (f): RiskFlag => ({
      severity: f.severity as RiskSeverity,
      description: f.description,
    }),
  );

  return (
    <Layout>
      <div
        className="mcp-ui-panel p-6 space-y-6 max-w-4xl mx-auto"
        data-ocid="mcp.activity_detail.page"
      >
        {/* Back */}
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          onClick={() => navigate({ to: "/mcp/activities" })}
          data-ocid="mcp.activity_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Activity List
        </Button>

        {/* Section 1 – Header */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <h1 className="text-lg font-semibold text-foreground leading-tight">
              {activity.title}
            </h1>
            <StatusBadge status={activity.status} />
          </div>
          <SovereignTimestamp timestamp={activity.created_at} label="Created" />
        </div>

        {/* Section 2 – Basic fields */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <SectionHeader>Activity Details</SectionHeader>
          <DetailRow label="Description">
            <p className="text-sm leading-relaxed">{activity.description}</p>
          </DetailRow>
          <DetailRow label="Type">
            <span className="font-score text-xs">
              {activity.activity_type === ActivityType.retroactive
                ? "Retroactive"
                : "Ongoing"}
            </span>
          </DetailRow>
          <DetailRow label="Dates">
            <span className="font-score text-xs tabular-nums">
              {activity.start_date}
              {activity.end_date ? ` → ${activity.end_date}` : " (ongoing)"}
            </span>
          </DetailRow>
          <DetailRow label="Hours">
            <span className="font-score text-sm tabular-nums font-semibold">
              {activity.hours_spent.toFixed(1)} hrs
            </span>
          </DetailRow>
          {(activity.wages != null ||
            activity.supplies != null ||
            activity.contractors != null) && (
            <DetailRow label="QRE Costs">
              <div className="flex flex-wrap gap-3 font-score text-xs">
                {activity.wages != null && (
                  <span>Wages: ${activity.wages.toLocaleString()}</span>
                )}
                {activity.supplies != null && (
                  <span>Supplies: ${activity.supplies.toLocaleString()}</span>
                )}
                {activity.contractors != null && (
                  <span>
                    Contractors: ${activity.contractors.toLocaleString()}
                  </span>
                )}
              </div>
            </DetailRow>
          )}
        </div>

        {/* Section 3 – Four-Part Test */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <SectionHeader>IRC §41 Four-Part Test</SectionHeader>
          <FourPartTestDisplay result={activity.four_part_test_result} />
        </div>

        {/* Section 4 – Scores */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <SectionHeader>Classification Scores</SectionHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
                Classical Score
              </p>
              <ScoreBadge
                score={activity.eligibility_score}
                label={activity.eligibility_label}
              />
            </div>
            <div className="space-y-1.5">
              <QuantumScoreDisplay
                score={activity.quantum_adjusted_score}
                label={activity.eligibility_label}
              />
            </div>
            <div className="sm:col-span-2">
              <EligibilityBadge label={activity.eligibility_label} />
            </div>
          </div>
          <DecoherenceWarning
            quantumScore={activity.quantum_adjusted_score}
            hoursSpent={activity.hours_spent}
          />
        </div>

        {/* Section 5 – AI Analysis */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-4">
          <SectionHeader>AI Analysis</SectionHeader>
          <AIReasoningBlock
            reasoning={activity.ai_reasoning ?? activity.agent_reasoning}
            suggestions={activity.ai_suggestions}
            riskFlags={riskFlags}
            isMock={false}
          />
        </div>

        {/* Section 6 – Tags */}
        {activity.tags.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <SectionHeader>Tags</SectionHeader>
            <div className="flex flex-wrap gap-2">
              {activity.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-score text-xs text-primary"
                >
                  <Tag className="w-2.5 h-2.5" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Section 7 – Linked Experiments */}
        {linkedExperiments.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <SectionHeader>Linked Experiments</SectionHeader>
            <div className="space-y-2">
              {linkedExperiments.map((exp) => (
                <Link
                  key={exp.id}
                  to="/experiments"
                  className="flex items-center justify-between rounded-md px-3 py-2 bg-secondary/40 hover:bg-secondary/60 transition-colors"
                >
                  <span className="text-sm text-foreground">
                    {exp.hypothesis.slice(0, 80)}…
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Section 8 – Audit Trail */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-3">
          <SectionHeader>Audit Trail (last 5)</SectionHeader>
          <AuditTrail entityId={id} />
        </div>

        {/* Section 9 – Admin Notes */}
        {activity.admin_notes && (
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <SectionHeader>Admin Notes</SectionHeader>
            <p className="text-sm text-foreground leading-relaxed">
              {activity.admin_notes}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              navigate({ to: "/mcp/irs-reasoning", search: { activityId: id } })
            }
            data-ocid="mcp.activity_detail.irs_button"
          >
            View IRS Analysis
          </Button>
        </div>
      </div>
    </Layout>
  );
}
