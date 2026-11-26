import { ActivityStatus, EligibilityLabel } from "@/backend";
import { EligibilityBadge } from "@/components/EligibilityBadge";
import { Layout } from "@/components/Layout";
import { RiskFlagBadge } from "@/components/RiskFlagBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBackend } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { RDActivity, RNDProgram, RiskFlag } from "@/types";
// JSON contract: { filters: { dateRange?, projectId?, riskLevel?, status? }, activities: RDActivity[], totalCount: number }
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useRouter, useSearch } from "@tanstack/react-router";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Eye,
  Filter,
  Scale,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

type SortKey = "hours" | "score" | "date";
type SortDir = "asc" | "desc";
type RiskLevel = "any" | "none" | "has_high" | "has_medium";

function getTopSeverity(flags: RDActivity["ai_risk_flags"]): RiskLevel {
  if (!flags.length) return "none";
  if (flags.some((f) => f.severity === "high")) return "has_high";
  if (flags.some((f) => f.severity === "medium")) return "has_medium";
  return "any";
}

function RiskCount({ flags }: { flags: RDActivity["ai_risk_flags"] }) {
  if (!flags.length)
    return <span className="text-xs text-muted-foreground font-score">—</span>;
  const sev = getTopSeverity(flags);
  const cls =
    sev === "has_high"
      ? "bg-ineligible text-ineligible border-ineligible"
      : sev === "has_medium"
        ? "bg-borderline text-borderline border-borderline"
        : "bg-primary/15 text-primary border-primary/30";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-score text-xs font-semibold",
        cls,
      )}
    >
      {flags.length} {flags.length === 1 ? "risk" : "risks"}
    </span>
  );
}

function StatusBadge({ status }: { status: ActivityStatus }) {
  const map: Record<ActivityStatus, { label: string; cls: string }> = {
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
  const cfg = map[status] ?? map[ActivityStatus.draft];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-score text-xs font-medium",
        cfg.cls,
      )}
    >
      {cfg.label}
    </span>
  );
}

function SortHeader({
  col,
  label,
  sort,
  onSort,
}: {
  col: SortKey;
  label: string;
  sort: { key: SortKey; dir: SortDir };
  onSort: (k: SortKey) => void;
}) {
  const active = sort.key === col;
  return (
    <button
      type="button"
      onClick={() => onSort(col)}
      className="flex items-center gap-1 text-xs font-score uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
    >
      {label}
      {active ? (
        sort.dir === "asc" ? (
          <ChevronUp className="w-3 h-3" />
        ) : (
          <ChevronDown className="w-3 h-3" />
        )
      ) : (
        <ArrowUpDown className="w-3 h-3 opacity-40" />
      )}
    </button>
  );
}

export function ActivityListPage() {
  const { actor, isFetching } = useBackend();
  const navigate = useNavigate();

  const [dateStart, setDateStart] = useState("");
  const [dateEnd, setDateEnd] = useState("");
  const [projectId, setProjectId] = useState("all");
  const [riskLevel, setRiskLevel] = useState<RiskLevel>("any");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({
    key: "date",
    dir: "desc",
  });

  const { data: activities = [], isLoading: loadingActs } = useQuery<
    RDActivity[]
  >({
    queryKey: ["activities", "list_my"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_activities(null, null);
    },
    enabled: !!actor && !isFetching,
  });

  const { data: programs = [] } = useQuery<RNDProgram[]>({
    queryKey: ["programs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_programs();
    },
    enabled: !!actor && !isFetching,
  });

  const activeFilters: string[] = [];
  if (dateStart) activeFilters.push(`From: ${dateStart}`);
  if (dateEnd) activeFilters.push(`To: ${dateEnd}`);
  if (projectId !== "all")
    activeFilters.push(
      `Program: ${programs.find((p) => p.id === projectId)?.name ?? projectId}`,
    );
  if (riskLevel !== "any")
    activeFilters.push(`Risk: ${riskLevel.replace("has_", "Has ")}`);
  if (statusFilter !== "all") activeFilters.push(`Status: ${statusFilter}`);

  const clearFilters = () => {
    setDateStart("");
    setDateEnd("");
    setProjectId("all");
    setRiskLevel("any");
    setStatusFilter("all");
  };

  const toggleSort = (key: SortKey) =>
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "desc" },
    );

  const filtered = useMemo(() => {
    return activities
      .filter((a) => {
        if (dateStart && a.start_date < dateStart) return false;
        if (dateEnd && a.start_date > dateEnd) return false;
        if (projectId !== "all" && a.program_id !== projectId) return false;
        if (statusFilter !== "all" && a.status !== statusFilter) return false;
        if (riskLevel === "none" && a.ai_risk_flags.length > 0) return false;
        if (
          riskLevel === "has_high" &&
          !a.ai_risk_flags.some((f) => f.severity === "high")
        )
          return false;
        if (
          riskLevel === "has_medium" &&
          !a.ai_risk_flags.some((f) => f.severity === "medium")
        )
          return false;
        return true;
      })
      .sort((a, b) => {
        const mul = sort.dir === "asc" ? 1 : -1;
        if (sort.key === "hours") return (a.hours_spent - b.hours_spent) * mul;
        if (sort.key === "score")
          return (a.quantum_adjusted_score - b.quantum_adjusted_score) * mul;
        return a.start_date.localeCompare(b.start_date) * mul;
      });
  }, [
    activities,
    dateStart,
    dateEnd,
    projectId,
    statusFilter,
    riskLevel,
    sort,
  ]);

  return (
    <Layout>
      <div className="p-6 space-y-6" data-ocid="mcp.activity_list.page">
        {/* Page header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-score text-lg font-bold text-foreground tracking-tight">
              Activity List
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              MCP-UI · IRC §41 classified activities
            </p>
          </div>
          {activeFilters.length > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="mcp.activity_list.clear_filters"
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-score text-xs text-primary"
              >
                <Filter className="w-2.5 h-2.5" />
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 rounded-lg border border-border bg-card p-4">
          <div className="space-y-1">
            <label
              htmlFor="filter-date-start"
              className="text-xs font-score uppercase tracking-widest text-muted-foreground"
            >
              Start Date
            </label>
            <Input
              id="filter-date-start"
              type="date"
              value={dateStart}
              onChange={(e) => setDateStart(e.target.value)}
              className="bg-background h-8 text-xs font-score"
              data-ocid="mcp.activity_list.filter_date_start"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="filter-date-end"
              className="text-xs font-score uppercase tracking-widest text-muted-foreground"
            >
              End Date
            </label>
            <Input
              id="filter-date-end"
              type="date"
              value={dateEnd}
              onChange={(e) => setDateEnd(e.target.value)}
              className="bg-background h-8 text-xs font-score"
              data-ocid="mcp.activity_list.filter_date_end"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="filter-program"
              className="text-xs font-score uppercase tracking-widest text-muted-foreground"
            >
              Program
            </label>
            <Select value={projectId} onValueChange={setProjectId}>
              <SelectTrigger
                className="bg-background h-8 text-xs"
                data-ocid="mcp.activity_list.filter_program"
              >
                <SelectValue placeholder="All Programs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Programs</SelectItem>
                {programs.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label
              htmlFor="filter-risk"
              className="text-xs font-score uppercase tracking-widest text-muted-foreground"
            >
              Risk Level
            </label>
            <Select
              value={riskLevel}
              onValueChange={(v) => setRiskLevel(v as RiskLevel)}
            >
              <SelectTrigger
                className="bg-background h-8 text-xs"
                data-ocid="mcp.activity_list.filter_risk"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="none">No Flags</SelectItem>
                <SelectItem value="has_high">Has High Risk</SelectItem>
                <SelectItem value="has_medium">Has Medium Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label
              htmlFor="filter-status"
              className="text-xs font-score uppercase tracking-widest text-muted-foreground"
            >
              Status
            </label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger
                className="bg-background h-8 text-xs"
                data-ocid="mcp.activity_list.filter_status"
              >
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value={ActivityStatus.draft}>Draft</SelectItem>
                <SelectItem value={ActivityStatus.submitted}>
                  Submitted
                </SelectItem>
                <SelectItem value={ActivityStatus.approved}>
                  Approved
                </SelectItem>
                <SelectItem value={ActivityStatus.rejected}>
                  Rejected
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-secondary/40">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                    Activity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                    Project
                  </th>
                  <th className="px-4 py-3 text-right">
                    <SortHeader
                      col="hours"
                      label="Hours"
                      sort={sort}
                      onSort={toggleSort}
                    />
                  </th>
                  <th className="px-4 py-3 text-right">
                    <SortHeader
                      col="score"
                      label="Score"
                      sort={sort}
                      onSort={toggleSort}
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                    Label
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                    AI Flags
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-score uppercase tracking-widest text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {loadingActs ? (
                  ["a", "b", "c", "d", "e"].map((rowKey) => (
                    <tr key={`skel-row-${rowKey}`} className="animate-pulse">
                      {["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"].map(
                        (colKey) => (
                          <td
                            key={`skel-cell-${rowKey}-${colKey}`}
                            className="px-4 py-3"
                          >
                            <div className="h-4 rounded bg-secondary/50" />
                          </td>
                        ),
                      )}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-12 text-center"
                      data-ocid="mcp.activity_list.empty_state"
                    >
                      <p className="font-score text-sm text-muted-foreground">
                        No activities found.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activeFilters.length > 0
                          ? "Try adjusting your filters."
                          : "Log your first R&D activity to get started."}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((act, i) => {
                    const prog = programs.find((p) => p.id === act.program_id);
                    return (
                      <tr
                        key={act.id}
                        className="hover:bg-secondary/30 transition-colors cursor-pointer"
                        tabIndex={0}
                        onClick={() =>
                          navigate({
                            to: "/mcp/activity/$id",
                            params: { id: act.id },
                          })
                        }
                        onKeyDown={(e) =>
                          e.key === "Enter" &&
                          navigate({
                            to: "/mcp/activity/$id",
                            params: { id: act.id },
                          })
                        }
                        data-ocid={`mcp.activity_list.item.${i + 1}`}
                      >
                        <td className="px-4 py-3 max-w-[260px]">
                          <p className="text-sm font-medium text-foreground truncate">
                            {act.title}
                          </p>
                          <p className="text-xs text-muted-foreground font-score">
                            {act.start_date}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">
                          {prog?.name ?? <span className="opacity-40">—</span>}
                        </td>
                        <td className="px-4 py-3 text-right font-score text-sm tabular-nums">
                          {act.hours_spent.toFixed(1)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="font-score text-sm tabular-nums">
                            ⚛ {act.quantum_adjusted_score.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <EligibilityBadge
                            label={act.eligibility_label}
                            size="sm"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <RiskCount flags={act.ai_risk_flags} />
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={act.status} />
                        </td>
                        <td className="px-4 py-3">
                          <div
                            className="flex items-center justify-end gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                          >
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-xs"
                              onClick={() =>
                                navigate({
                                  to: "/mcp/activity/$id",
                                  params: { id: act.id },
                                })
                              }
                              data-ocid={`mcp.activity_list.view_button.${i + 1}`}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2 text-xs text-primary"
                              onClick={() =>
                                navigate({
                                  to: "/mcp/irs-reasoning",
                                  search: { activityId: act.id },
                                })
                              }
                              data-ocid={`mcp.activity_list.irs_button.${i + 1}`}
                            >
                              <Scale className="w-3 h-3 mr-1" />
                              IRS
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          {!loadingActs && filtered.length > 0 && (
            <div className="border-t border-border px-4 py-2 bg-secondary/20">
              <p className="font-score text-xs text-muted-foreground">
                {filtered.length} of {activities.length} activities
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
