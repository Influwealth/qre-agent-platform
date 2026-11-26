// JSON contract: {} -> { insights: PatternInsight[], summary: { byType: Record<PatternType, number> } }
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  BarChart2,
  Brain,
  CheckCircle2,
  Clock,
  RefreshCw,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../../components/Layout";
import { SovereignTimestamp } from "../../components/SovereignTimestamp";
import { usePatterns } from "../../hooks/use-patterns";
import type { PatternInsight } from "../../types";
import { PatternType } from "../../types";

// ─── Types ────────────────────────────────────────────────────────────────────

const PATTERN_DOTS: Record<
  PatternType,
  { color: string; dot: string; icon: React.ReactNode }
> = {
  [PatternType.hours_trend]: {
    color: "text-primary",
    dot: "bg-primary",
    icon: <TrendingUp className="w-3.5 h-3.5" />,
  },
  [PatternType.vague_descriptions]: {
    color: "text-amber-400",
    dot: "bg-amber-400",
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
  },
  [PatternType.likely_missed]: {
    color: "text-emerald-400",
    dot: "bg-emerald-400",
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  [PatternType.high_scrutiny]: {
    color: "text-destructive",
    dot: "bg-destructive",
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
  },
  [PatternType.credential_gap]: {
    color: "text-indigo-400",
    dot: "bg-indigo-400",
    icon: <Brain className="w-3.5 h-3.5" />,
  },
};

const TYPE_ROWS: PatternType[] = [
  PatternType.hours_trend,
  PatternType.vague_descriptions,
  PatternType.likely_missed,
  PatternType.high_scrutiny,
  PatternType.credential_gap,
];

const TYPE_LABELS: Record<PatternType, string> = {
  [PatternType.hours_trend]: "Hours Trend",
  [PatternType.vague_descriptions]: "Vague Descriptions",
  [PatternType.likely_missed]: "Likely Missed",
  [PatternType.high_scrutiny]: "High Scrutiny",
  [PatternType.credential_gap]: "Credential Gap",
};

// ─── Summary Pill ─────────────────────────────────────────────────────────────

function SummaryPill({
  type,
  count,
}: {
  type: PatternType;
  count: number;
}) {
  const cfg = PATTERN_DOTS[type];
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1",
        count === 0 && "opacity-40",
      )}
      data-ocid={`pattern_summary.${type}`}
    >
      <span className={cn("w-2 h-2 rounded-full shrink-0", cfg.dot)} />
      <span className={cn("font-score text-xs", cfg.color)}>
        {TYPE_LABELS[type]}
      </span>
      <span className="font-score text-xs font-bold text-foreground">
        {count}
      </span>
    </div>
  );
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

function TimelineDot({
  insight,
  xPct,
  rowIdx,
  isSelected,
  onClick,
}: {
  insight: PatternInsight;
  xPct: number;
  rowIdx: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  return (
    <button
      type="button"
      aria-label={`Pattern: ${insight.description.slice(0, 60)}`}
      data-ocid={`pattern_timeline.dot.${insight.id}`}
      onClick={onClick}
      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
      style={{
        left: `${xPct}%`,
        top: `${(rowIdx + 0.5) * (100 / TYPE_ROWS.length)}%`,
      }}
    >
      <span
        className={cn(
          "block w-3.5 h-3.5 rounded-full border-2 border-background transition-transform",
          "group-hover:scale-150",
          cfg.dot,
          isSelected && "scale-150 ring-2 ring-offset-1 ring-offset-background",
          isSelected && `ring-current ${cfg.color}`,
        )}
      />
    </button>
  );
}

function Timeline({
  insights,
  selectedId,
  onSelect,
}: {
  insights: PatternInsight[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  if (insights.length === 0) return null;

  const dates = insights
    .map((i) => new Date(i.time_window_start).getTime())
    .filter(Boolean);
  const minDate = Math.min(...dates);
  const maxDate = Math.max(...dates);
  const range = maxDate - minDate || 1;

  const xPct = (insight: PatternInsight) => {
    const d = new Date(insight.time_window_start).getTime();
    return 5 + ((d - minDate) / range) * 90;
  };

  return (
    <div
      className="relative w-full border border-border rounded-lg bg-card overflow-hidden"
      style={{ height: `${TYPE_ROWS.length * 52}px` }}
      data-ocid="pattern_timeline"
      aria-label="Pattern insight timeline"
    >
      {/* Row bands */}
      {TYPE_ROWS.map((type, rowIdx) => (
        <div
          key={type}
          className={cn(
            "absolute left-0 right-0 flex items-center px-3",
            rowIdx % 2 === 0 && "bg-secondary/20",
          )}
          style={{
            top: `${rowIdx * (100 / TYPE_ROWS.length)}%`,
            height: `${100 / TYPE_ROWS.length}%`,
          }}
        >
          <span
            className={cn(
              "font-score text-xs w-[130px] shrink-0",
              PATTERN_DOTS[type].color,
            )}
          >
            {TYPE_LABELS[type]}
          </span>
        </div>
      ))}
      {/* Axis line */}
      <div
        className="absolute left-[138px] right-3 bottom-3 h-px bg-border"
        aria-hidden="true"
      />
      {/* Dots */}
      {insights.map((insight) => {
        const rowIdx = TYPE_ROWS.indexOf(insight.pattern_type);
        if (rowIdx < 0) return null;
        return (
          <TimelineDot
            key={insight.id}
            insight={insight}
            xPct={xPct(insight)}
            rowIdx={rowIdx}
            isSelected={selectedId === insight.id}
            onClick={() => onSelect(insight.id)}
          />
        );
      })}
    </div>
  );
}

// ─── Detail Sidebar ────────────────────────────────────────────────────────────

function DetailSidebar({
  insight,
  onClose,
}: {
  insight: PatternInsight;
  onClose: () => void;
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  return (
    <aside
      className="border border-border rounded-lg bg-card p-5 space-y-4 flex-shrink-0 w-full lg:w-80 xl:w-96"
      data-ocid="pattern_detail_sidebar"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={cn("w-2.5 h-2.5 rounded-full shrink-0", cfg.dot)} />
          <span
            className={cn(
              "font-score text-xs font-semibold uppercase tracking-widest",
              cfg.color,
            )}
          >
            {TYPE_LABELS[insight.pattern_type]}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
          aria-label="Close detail"
          data-ocid="pattern_detail_sidebar.close_button"
        >
          ×
        </button>
      </div>
      <p className="text-sm text-foreground leading-relaxed">
        {insight.description}
      </p>
      <div className="space-y-1">
        <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
          Time Window
        </p>
        <p className="font-score text-xs text-foreground">
          {insight.time_window_start} → {insight.time_window_end}
        </p>
      </div>
      <div className="space-y-1">
        <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
          Confidence
        </p>
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className={cn("h-full rounded-full", cfg.dot)}
              style={{
                width: `${Math.round(insight.confidence_score * 100)}%`,
              }}
            />
          </div>
          <span className="font-score text-xs tabular-nums text-foreground">
            {Math.round(insight.confidence_score * 100)}%
          </span>
        </div>
      </div>
      {insight.suggested_actions.length > 0 && (
        <div className="space-y-2">
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Suggested Actions
          </p>
          <ul className="space-y-1.5">
            {insight.suggested_actions.map((action) => (
              <li key={action} className="flex items-start gap-1.5 text-sm">
                <span className="font-score text-primary mt-0.5 shrink-0">
                  →
                </span>
                <span className="text-foreground">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {insight.related_activity_ids.length > 0 && (
        <div className="space-y-1">
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Related Activities
          </p>
          <p className="font-score text-xs text-muted-foreground">
            {insight.related_activity_ids.length} linked
          </p>
        </div>
      )}
      <SovereignTimestamp timestamp={insight.created_at} label="Detected" />
    </aside>
  );
}

// ─── Insight Card ──────────────────────────────────────────────────────────────

function InsightCard({
  insight,
  isSelected,
  onSelect,
  patternTypeBadgeClass,
}: {
  insight: PatternInsight;
  isSelected: boolean;
  onSelect: () => void;
  patternTypeBadgeClass: (t: PatternType) => string;
}) {
  const cfg = PATTERN_DOTS[insight.pattern_type];
  const confidencePct = Math.round(insight.confidence_score * 100);
  return (
    <button
      type="button"
      className={cn(
        "rounded-lg border bg-card p-5 space-y-3 transition-colors cursor-pointer text-left w-full",
        isSelected ? "border-primary" : "border-border hover:border-primary/50",
      )}
      onClick={onSelect}
      aria-pressed={isSelected}
      data-ocid={`pattern_card.${insight.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-score text-xs font-medium",
              patternTypeBadgeClass(insight.pattern_type),
            )}
          >
            {cfg.icon}
            {TYPE_LABELS[insight.pattern_type]}
          </span>
        </div>
        <SovereignTimestamp timestamp={insight.created_at} label="" />
      </div>
      <p className="text-sm text-foreground leading-relaxed">
        {insight.description}
      </p>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className={cn("h-full rounded-full", cfg.dot)}
            style={{ width: `${confidencePct}%` }}
          />
        </div>
        <span className="font-score text-xs tabular-nums text-muted-foreground">
          {confidencePct}% confidence
        </span>
      </div>
      {insight.suggested_actions.length > 0 && (
        <ul className="space-y-1">
          {insight.suggested_actions.slice(0, 2).map((a) => (
            <li
              key={a}
              className="flex items-start gap-1.5 text-xs text-muted-foreground"
            >
              <span className="font-score text-primary shrink-0 mt-0.5">→</span>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      )}
      {insight.related_activity_ids.length > 0 && (
        <Link
          to="/mcp/activities"
          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
          data-ocid={`pattern_card.${insight.id}.view_activities_link`}
          onClick={(e) => e.stopPropagation()}
        >
          <Activity className="w-3 h-3" />
          View {insight.related_activity_ids.length} related activit
          {insight.related_activity_ids.length === 1 ? "y" : "ies"}
        </Link>
      )}
    </button>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function PatternInsightGraphPage() {
  const {
    insights,
    analyzing,
    error,
    runAnalysis,
    loadInsights,
    patternTypeBadgeClass,
  } = usePatterns();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      loadInsights();
    }
  }, [loadInsights]);

  const selectedInsight = insights.find((i) => i.id === selectedId) ?? null;

  const byType = Object.fromEntries(
    TYPE_ROWS.map((type) => [
      type,
      insights.filter((i) => i.pattern_type === type).length,
    ]),
  ) as Record<PatternType, number>;

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div
          className="flex items-center justify-between gap-4"
          data-ocid="pattern_graph.header"
        >
          <div>
            <h1 className="font-score text-xl font-semibold text-foreground">
              Agent Pattern Analysis
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              AI-detected patterns across your R&D activity history
            </p>
          </div>
          <Button
            onClick={runAnalysis}
            disabled={analyzing}
            data-ocid="pattern_graph.run_analysis_button"
            className="gap-2 shrink-0"
          >
            {analyzing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Zap className="w-4 h-4" />
            )}
            {analyzing ? "Analyzing..." : "Run Analysis"}
          </Button>
        </div>

        {/* Summary pills */}
        <div
          className="flex flex-wrap gap-2"
          data-ocid="pattern_graph.summary_row"
        >
          {TYPE_ROWS.map((type) => (
            <SummaryPill key={type} type={type} count={byType[type]} />
          ))}
        </div>

        {/* Error */}
        {error && (
          <div
            className="flex items-center gap-2 rounded-lg border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive"
            data-ocid="pattern_graph.error_state"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Empty state */}
        {!analyzing && insights.length === 0 && (
          <div
            className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center"
            data-ocid="pattern_graph.empty_state"
          >
            <BarChart2 className="w-10 h-10 text-muted-foreground mb-3" />
            <p className="font-score text-sm font-medium text-foreground">
              No patterns detected
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Run analysis to detect patterns across your R&D activities.
            </p>
            <Button
              onClick={runAnalysis}
              variant="outline"
              className="mt-4 gap-2"
              data-ocid="pattern_graph.empty_run_button"
            >
              <Zap className="w-4 h-4" />
              Run Analysis
            </Button>
          </div>
        )}

        {/* Timeline + sidebar */}
        {insights.length > 0 && (
          <>
            <div className="space-y-2">
              <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
                Timeline — click any dot to inspect
              </p>
              <Timeline
                insights={insights}
                selectedId={selectedId}
                onSelect={(id) =>
                  setSelectedId((cur) => (cur === id ? null : id))
                }
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-5">
              {/* Cards */}
              <div
                className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4"
                data-ocid="pattern_graph.card_list"
              >
                {insights.map((insight) => (
                  <InsightCard
                    key={insight.id}
                    insight={insight}
                    isSelected={selectedId === insight.id}
                    onSelect={() =>
                      setSelectedId((cur) =>
                        cur === insight.id ? null : insight.id,
                      )
                    }
                    patternTypeBadgeClass={patternTypeBadgeClass}
                  />
                ))}
              </div>
              {/* Sidebar */}
              {selectedInsight && (
                <DetailSidebar
                  insight={selectedInsight}
                  onClose={() => setSelectedId(null)}
                />
              )}
            </div>
          </>
        )}

        {/* Loading skeleton */}
        {analyzing && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            data-ocid="pattern_graph.loading_state"
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-36 rounded-lg border border-border bg-card animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Footer note */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>
            Pattern analysis runs deterministically on your activity corpus.
            Results update each time you run analysis.
          </span>
        </div>
      </div>
    </Layout>
  );
}
