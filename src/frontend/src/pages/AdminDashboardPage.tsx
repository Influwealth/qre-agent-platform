import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Brain,
  Building2,
  ClipboardList,
  Clock,
  DollarSign,
  Loader2,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { EligibilityBadge } from "../components/EligibilityBadge";
import { Layout } from "../components/Layout";
import { ScoreBadge } from "../components/ScoreBadge";
import { SovereignTimestamp } from "../components/SovereignTimestamp";
import { useBackend } from "../hooks/use-backend";
import type { DeptQREReport, Organization, PatternInsight } from "../types";
import { ActivityStatus, type GlobalStats, type RDActivity } from "../types";

function StatCard({
  label,
  value,
  icon,
  accent,
  mono,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  accent?: boolean;
  mono?: boolean;
}) {
  return (
    <div
      className="rounded-lg border border-border bg-card p-5 flex flex-col gap-3"
      data-ocid="admin.stat_card"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
          {label}
        </span>
        <span
          className={cn(
            "p-2 rounded-md bg-secondary/60",
            accent && "bg-primary/15",
          )}
        >
          {icon}
        </span>
      </div>
      <span
        className={cn(
          "text-2xl font-semibold tracking-tight",
          mono && "font-score",
          accent && "text-primary",
        )}
      >
        {value}
      </span>
    </div>
  );
}

function QuickLink({
  to,
  icon,
  label,
  description,
  ocid,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  description: string;
  ocid: string;
}) {
  return (
    <Link
      to={to}
      data-ocid={ocid}
      className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 hover:border-primary/40 hover:bg-primary/5 transition-smooth"
    >
      <span className="p-2.5 rounded-md bg-secondary/60 group-hover:bg-primary/15 transition-smooth text-muted-foreground group-hover:text-primary shrink-0">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
    </Link>
  );
}

const PATTERN_TYPE_STYLES: Record<string, { pill: string; label: string }> = {
  hours_trend: {
    pill: "bg-primary/15 text-primary border-primary/20",
    label: "Hours Trend",
  },
  vague_descriptions: {
    pill: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    label: "Vague Descriptions",
  },
  likely_missed: {
    pill: "bg-green-500/15 text-green-400 border-green-500/20",
    label: "Likely Missed",
  },
  high_scrutiny: {
    pill: "bg-destructive/15 text-destructive border-destructive/20",
    label: "High IRS Scrutiny",
  },
  credential_gap: {
    pill: "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
    label: "Credential Gap",
  },
};

function OrgPatternInsightsSection() {
  const { actor, isFetching } = useBackend();
  const [insights, setInsights] = useState<PatternInsight[]>([]);
  const [_orgs, _setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    setLoading(true);
    Promise.all([actor.admin_list_insights(null)])
      .then(([ins]) => setInsights(ins))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  const handleRunAnalysis = async () => {
    if (!actor) return;
    setRunning(true);
    try {
      // Use first available org if any, otherwise trigger for all via empty org id
      const firstOrgId = _orgs[0]?.id ?? "global";
      const results = await actor.admin_run_org_pattern_analysis(firstOrgId);
      setInsights((prev) => {
        const ids = new Set(results.map((r) => r.id));
        return [...results, ...prev.filter((p) => !ids.has(p.id))];
      });
    } catch (_e) {
      // silent — no external crash
    } finally {
      setRunning(false);
    }
  };

  const top5 = insights.slice(0, 5);

  return (
    <section data-ocid="admin.org_insights.section">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Org Pattern Insights
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary uppercase tracking-wider">
            <Brain className="w-2.5 h-2.5" />
            AI
          </span>
        </div>
        <button
          type="button"
          onClick={handleRunAnalysis}
          disabled={running || !actor}
          data-ocid="admin.org_insights.run_analysis_button"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/60 px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {running ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <TrendingUp className="w-3 h-3" />
          )}
          {running ? "Running…" : "Run Org Analysis"}
        </button>
      </div>

      {loading ? (
        <div className="space-y-2" data-ocid="admin.org_insights.loading_state">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : top5.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/40 py-10 text-center"
          data-ocid="admin.org_insights.empty_state"
        >
          <Brain className="w-9 h-9 text-muted-foreground/30 mb-3" />
          <p className="text-sm text-muted-foreground font-medium">
            No org-level insights yet
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Click <span className="text-primary">Run Org Analysis</span> to scan
            all organizations
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden divide-y divide-border">
          {top5.map((insight, idx) => {
            const style =
              PATTERN_TYPE_STYLES[insight.pattern_type] ??
              PATTERN_TYPE_STYLES.credential_gap;
            return (
              <div
                key={insight.id}
                className="flex items-start gap-3 px-4 py-3 hover:bg-secondary/20 transition-smooth"
                data-ocid={`admin.org_insights.item.${idx + 1}`}
              >
                <span
                  className={cn(
                    "mt-0.5 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider shrink-0",
                    style.pill,
                  )}
                >
                  {style.label}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground line-clamp-2 leading-relaxed">
                    {insight.description}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {insight.related_activity_ids.length} activities ·{" "}
                    {Math.round(insight.confidence_score * 100)}% confidence
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function DeptQREOverviewSection() {
  const { actor, isFetching } = useBackend();
  const [reports, _setReports] = useState<DeptQREReport[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    // Load dept reports: first list orgs, then members, then fetch per-dept
    // For now, we have no direct "list_all_depts" endpoint exposed in this page;
    // The table shows a placeholder until org + dept management is wired.
    setLoading(false);
  }, [actor, isFetching]);

  const fmtUSD = (v: number) =>
    `${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      ",",
    );

  return (
    <section data-ocid="admin.dept_qre.section">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Department QRE Overview
        </h2>
        <Link
          to="/admin/activities"
          className="text-xs text-muted-foreground hover:text-primary transition-smooth"
          data-ocid="admin.dept_qre.org_management_link"
        >
          Org Management (coming soon)
        </Link>
      </div>

      {loading ? (
        <div className="space-y-2" data-ocid="admin.dept_qre.loading_state">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-10" />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card/40 py-10 text-center"
          data-ocid="admin.dept_qre.empty_state"
        >
          <Building2 className="w-9 h-9 text-muted-foreground/30 mb-3" />
          <p className="text-sm text-muted-foreground font-medium">
            No departments configured
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Create an organization to enable department reporting
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-secondary/40 border-b border-border">
              <tr>
                <th className="text-left px-4 py-2.5 font-medium text-muted-foreground">
                  Department
                </th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground">
                  Total Hours
                </th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground">
                  Eligible Hours
                </th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground">
                  Est. QRE ($)
                </th>
                <th className="text-right px-4 py-2.5 font-medium text-muted-foreground">
                  Risk Flags
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reports.map((r, idx) => (
                <tr
                  key={r.dept_id}
                  className="hover:bg-secondary/20 transition-smooth"
                  data-ocid={`admin.dept_qre.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {r.dept_name}
                  </td>
                  <td className="px-4 py-3 text-right font-score text-muted-foreground">
                    {r.total_hours.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right font-score text-eligible">
                    {r.eligible_hours.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right font-score text-foreground">
                    {fmtUSD(r.total_qre_value)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {Number(r.risk_flag_count) > 0 ? (
                      <span className="inline-flex items-center gap-1 text-destructive">
                        <AlertTriangle className="w-3 h-3" />
                        {Number(r.risk_flag_count)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function AdminDashboardPage() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const { data: stats } = useQuery<GlobalStats>({
    queryKey: ["global_stats"],
    queryFn: async () => {
      if (!actor) throw new Error("no actor");
      return actor.get_global_stats();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: recentActivities = [] } = useQuery<RDActivity[]>({
    queryKey: ["admin_activities", "submitted"],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.admin_list_activities(
        null,
        ActivityStatus.submitted,
        null,
      );
      return all.slice(0, 5);
    },
    enabled: !!actor && !isFetching,
  });

  const fmtQRE = (v: number | undefined) =>
    v !== undefined
      ? `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
      : "—";
  const fmtBig = (v: bigint | undefined) =>
    v !== undefined ? Number(v).toLocaleString() : "—";

  return (
    <Layout>
      <div className="p-6 max-w-6xl mx-auto space-y-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-primary/15">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              QRE-Agent Platform — Global Overview
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="admin.stats_section"
        >
          <StatCard
            label="Pending Enrollments"
            value={fmtBig(stats?.pending_enrollments)}
            icon={<Clock className="w-4 h-4 text-borderline" />}
          />
          <StatCard
            label="Submitted Activities"
            value={fmtBig(stats?.submitted_activities)}
            icon={<ClipboardList className="w-4 h-4 text-primary" />}
            accent
          />
          <StatCard
            label="Total Users"
            value={fmtBig(stats?.total_users)}
            icon={<Users className="w-4 h-4 text-muted-foreground" />}
          />
          <StatCard
            label="Global QRE Value"
            value={fmtQRE(stats?.global_qre_value)}
            icon={<DollarSign className="w-4 h-4 text-eligible" />}
            mono
          />
        </div>

        <div>
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <QuickLink
              to="/admin/activities"
              icon={<ClipboardList className="w-4 h-4" />}
              label="Activities Queue"
              description="Review & approve submitted R&D activities"
              ocid="admin.activities_queue_link"
            />
            <QuickLink
              to="/admin/enrollments"
              icon={<Users className="w-4 h-4" />}
              label="Enrollments Queue"
              description="Manage program enrollment requests"
              ocid="admin.enrollments_queue_link"
            />
            <QuickLink
              to="/admin/reports"
              icon={<BarChart3 className="w-4 h-4" />}
              label="Global Reports"
              description="Export QRE summaries and analytics"
              ocid="admin.reports_link"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Recent Submitted Activities
            </h2>
            <Link
              to="/admin/activities"
              className="text-xs text-primary hover:text-primary/80 transition-smooth"
              data-ocid="admin.view_all_activities_link"
            >
              View all →
            </Link>
          </div>
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            {recentActivities.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-12 text-center"
                data-ocid="admin.recent_activities.empty_state"
              >
                <TrendingUp className="w-8 h-8 text-muted-foreground/40 mb-3" />
                <p className="text-sm text-muted-foreground">
                  No submitted activities yet
                </p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-secondary/40 border-b border-border">
                  <tr>
                    <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">
                      Title
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground hidden sm:table-cell">
                      User
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">
                      Score
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground hidden md:table-cell">
                      Eligibility
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                      Submitted
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentActivities.map((act, i) => (
                    <tr
                      key={act.id}
                      className="hover:bg-secondary/20 transition-smooth cursor-pointer"
                      data-ocid={`admin.recent_activities.item.${i + 1}`}
                      onClick={() =>
                        navigate({
                          to: "/admin/activities/$id",
                          params: { id: act.id },
                        })
                      }
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        navigate({
                          to: "/admin/activities/$id",
                          params: { id: act.id },
                        })
                      }
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground truncate max-w-[200px]">
                          {act.title}
                        </p>
                        <p className="text-xs text-muted-foreground font-score">
                          {act.hours_spent}h
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className="font-score text-xs text-muted-foreground">
                          {act.user_principal.slice(0, 10)}…
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <ScoreBadge
                          score={act.eligibility_score}
                          label={act.eligibility_label}
                          size="sm"
                        />
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <EligibilityBadge
                          label={act.eligibility_label}
                          size="sm"
                        />
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <SovereignTimestamp
                          timestamp={act.created_at}
                          label=""
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
        {/* Org Pattern Insights */}
        <OrgPatternInsightsSection />

        {/* Department QRE Overview */}
        <DeptQREOverviewSection />
      </div>
    </Layout>
  );
}
