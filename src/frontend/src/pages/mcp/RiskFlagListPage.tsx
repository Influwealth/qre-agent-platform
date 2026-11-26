// JSON contract: { filters: { severity?, departmentId?, projectId? } } -> { riskItems: Array<{ activity: RDActivity, riskFlags: RiskFlag[], remediation: string }> }
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import {
  AlertOctagon,
  AlertTriangle,
  Check,
  Eye,
  Filter,
  Info,
  Shield,
} from "lucide-react";
import { useMemo, useState } from "react";
import { EligibilityBadge } from "../../components/EligibilityBadge";
import { Layout } from "../../components/Layout";
import { RiskFlagBadge } from "../../components/RiskFlagBadge";
import { SovereignTimestamp } from "../../components/SovereignTimestamp";
import { useBackend } from "../../hooks/use-backend";
import type { RDActivity, RiskFlag } from "../../types";
import { ActivityStatus, EligibilityLabel, RiskSeverity } from "../../types";

// ─── Types ────────────────────────────────────────────────────────────────────

type Severity = "all" | "high" | "medium" | "low";

const SEVERITY_CONFIG: Record<
  "high" | "medium" | "low",
  {
    label: string;
    color: string;
    bg: string;
    icon: React.ReactNode;
    count_cls: string;
  }
> = {
  high: {
    label: "High",
    color: "text-destructive",
    bg: "bg-destructive/10 border-destructive/30",
    icon: <AlertOctagon className="w-4 h-4" />,
    count_cls: "text-destructive",
  },
  medium: {
    label: "Medium",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    icon: <AlertTriangle className="w-4 h-4" />,
    count_cls: "text-amber-400",
  },
  low: {
    label: "Low",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/30",
    icon: <Info className="w-4 h-4" />,
    count_cls: "text-primary",
  },
};

function normalizeSev(sev: string): RiskSeverity {
  if (sev === "high") return RiskSeverity.high;
  if (sev === "medium") return RiskSeverity.medium;
  return RiskSeverity.low;
}

function topSeverity(flags: RiskFlag[]): "high" | "medium" | "low" {
  if (flags.some((f) => String(f.severity) === "high")) return "high";
  if (flags.some((f) => String(f.severity) === "medium")) return "medium";
  return "low";
}

// ─── Summary Counter ──────────────────────────────────────────────────────────

function SeverityCounter({
  severity,
  count,
  active,
  onClick,
}: {
  severity: "high" | "medium" | "low";
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const cfg = SEVERITY_CONFIG[severity];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-lg border px-4 py-3 transition-colors text-left",
        active ? cfg.bg : "bg-card border-border hover:border-primary/40",
      )}
      data-ocid={`risk_summary.${severity}_counter`}
    >
      <span className={cfg.color}>{cfg.icon}</span>
      <div>
        <p
          className={cn(
            "font-score text-xl font-bold tabular-nums",
            cfg.count_cls,
          )}
        >
          {count}
        </p>
        <p className="font-score text-xs text-muted-foreground">
          {cfg.label} risk
        </p>
      </div>
    </button>
  );
}

// ─── Risk Item Card ───────────────────────────────────────────────────────────

function RiskItemCard({
  activity,
  isReviewed,
  onMarkReviewed,
}: {
  activity: RDActivity;
  isReviewed: boolean;
  onMarkReviewed: (id: string) => void;
}) {
  const flags: RiskFlag[] = (activity.ai_risk_flags ?? []).map((f) => ({
    severity: normalizeSev(String(f.severity)) as RiskSeverity,
    description: f.description,
  }));
  const remediation = activity.ai_suggestions?.[0] ?? "";
  const sev = flags.length > 0 ? topSeverity(flags) : "low";
  const sevCfg = SEVERITY_CONFIG[sev];

  // Normalize status string from variant object
  const _statusKey =
    typeof activity.status === "object"
      ? Object.keys(activity.status)[0]
      : String(activity.status);
  const eligKey =
    typeof activity.eligibility_label === "object"
      ? (Object.keys(
          activity.eligibility_label,
        )[0] as keyof typeof EligibilityLabel)
      : (String(activity.eligibility_label) as keyof typeof EligibilityLabel);

  return (
    <div
      className={cn(
        "rounded-lg border bg-card p-5 space-y-4 transition-colors",
        isReviewed
          ? "opacity-60 border-border"
          : "border-border hover:border-primary/40",
      )}
      data-ocid={`risk_item.${activity.id}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <p
            className="font-medium text-foreground truncate"
            title={activity.title}
          >
            {activity.title}
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <EligibilityBadge
              label={
                EligibilityLabel[eligKey as keyof typeof EligibilityLabel] ??
                EligibilityLabel.ineligible
              }
              size="sm"
            />
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-score text-xs",
                sevCfg.bg,
                sevCfg.color,
              )}
            >
              {sevCfg.icon}
              {sevCfg.label}
            </span>
            <span className="font-score text-xs text-muted-foreground">
              {activity.hours_spent}h
            </span>
          </div>
        </div>
        <SovereignTimestamp timestamp={activity.created_at} label="" />
      </div>

      {/* Flags */}
      {flags.length > 0 && (
        <div className="space-y-1.5">
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Risk Flags
          </p>
          <RiskFlagBadge flags={flags} />
        </div>
      )}

      {/* Remediation */}
      {remediation && (
        <div className="flex items-start gap-2 rounded-md bg-secondary/40 px-3 py-2">
          <span className="font-score text-xs text-primary shrink-0 mt-0.5">
            →
          </span>
          <p className="text-xs text-foreground">{remediation}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 flex-wrap">
        <a
          href={`/mcp/activity/${activity.id}`}
          data-ocid={`risk_item.${activity.id}.view_activity_link`}
        >
          <Button variant="outline" size="sm" className="gap-1.5 text-xs">
            <Eye className="w-3.5 h-3.5" />
            View Activity
          </Button>
        </a>
        <Button
          variant={isReviewed ? "secondary" : "ghost"}
          size="sm"
          className="gap-1.5 text-xs"
          onClick={() => onMarkReviewed(activity.id)}
          data-ocid={`risk_item.${activity.id}.mark_reviewed_button`}
        >
          <Check className="w-3.5 h-3.5" />
          {isReviewed ? "Reviewed ✓" : "Mark Reviewed"}
        </Button>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function RiskFlagListPage() {
  const { actor, isFetching } = useBackend();
  const [severityFilter, setSeverityFilter] = useState<Severity>("all");
  const [search, setSearch] = useState("");
  const [reviewed, setReviewed] = useState<Set<string>>(new Set());
  const [showReviewed, setShowReviewed] = useState(false);

  const { data: allActivities = [], isLoading } = useQuery<RDActivity[]>({
    queryKey: ["activities", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.admin_list_activities(null, null, null);
    },
    enabled: !!actor && !isFetching,
  });

  // Only activities with risk flags
  const riskActivities = useMemo(
    () =>
      allActivities.filter(
        (a) => a.ai_risk_flags && a.ai_risk_flags.length > 0,
      ),
    [allActivities],
  );

  const highCount = riskActivities.filter((a) =>
    a.ai_risk_flags.some((f) => normalizeSev(String(f.severity)) === "high"),
  ).length;
  const medCount = riskActivities.filter(
    (a) =>
      !a.ai_risk_flags.some(
        (f) => normalizeSev(String(f.severity)) === "high",
      ) &&
      a.ai_risk_flags.some(
        (f) => normalizeSev(String(f.severity)) === "medium",
      ),
  ).length;
  const lowCount = riskActivities.length - highCount - medCount;

  const filtered = useMemo(() => {
    return riskActivities.filter((a) => {
      const flags = a.ai_risk_flags;
      const sev = topSeverity(
        flags.map((f) => ({
          severity: normalizeSev(String(f.severity)) as RiskSeverity,
          description: f.description,
        })),
      );
      if (severityFilter !== "all" && sev !== severityFilter) return false;
      if (!showReviewed && reviewed.has(a.id)) return false;
      if (search && !a.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [riskActivities, severityFilter, reviewed, showReviewed, search]);

  const toggleReviewed = (id: string) => {
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div
          className="flex items-start justify-between gap-4"
          data-ocid="risk_list.header"
        >
          <div>
            <h1 className="font-score text-xl font-semibold text-foreground">
              Risk Assessment
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Activities with AI-detected risk flags requiring attention
            </p>
          </div>
          <Shield className="w-7 h-7 text-muted-foreground shrink-0 mt-1" />
        </div>

        {/* Summary counters */}
        <div className="grid grid-cols-3 gap-3" data-ocid="risk_list.summary">
          {(["high", "medium", "low"] as const).map((sev) => (
            <SeverityCounter
              key={sev}
              severity={sev}
              count={
                sev === "high"
                  ? highCount
                  : sev === "medium"
                    ? medCount
                    : lowCount
              }
              active={severityFilter === sev}
              onClick={() =>
                setSeverityFilter((cur) => (cur === sev ? "all" : sev))
              }
            />
          ))}
        </div>

        {/* Filter bar */}
        <div
          className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
          data-ocid="risk_list.filter_bar"
        >
          <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
          <Input
            placeholder="Search by title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 max-w-[220px] bg-secondary/40"
            data-ocid="risk_list.search_input"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowReviewed((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-score text-xs transition-colors",
                showReviewed
                  ? "bg-primary/15 border-primary/40 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40",
              )}
              data-ocid="risk_list.reviewed_toggle"
            >
              <Check className="w-3 h-3" />
              Show reviewed
            </button>
          </div>
          <span className="ml-auto font-score text-xs text-muted-foreground">
            {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Loading */}
        {isLoading && (
          <div
            className="grid grid-cols-1 gap-4"
            data-ocid="risk_list.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-36 rounded-lg border border-border bg-card animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <div
            className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center"
            data-ocid="risk_list.empty_state"
          >
            <Shield className="w-10 h-10 text-muted-foreground mb-3" />
            <p className="font-score text-sm font-medium text-foreground">
              No risk flags found
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {riskActivities.length === 0
                ? "All activities are clean — no risk flags detected."
                : "No items match the current filters."}
            </p>
          </div>
        )}

        {/* Risk list */}
        {!isLoading && filtered.length > 0 && (
          <div
            className="grid grid-cols-1 gap-4"
            data-ocid="risk_list.card_list"
          >
            {filtered.map((activity) => (
              <RiskItemCard
                key={activity.id}
                activity={activity}
                isReviewed={reviewed.has(activity.id)}
                onMarkReviewed={toggleReviewed}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
