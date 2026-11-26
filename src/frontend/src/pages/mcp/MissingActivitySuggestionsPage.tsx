// JSON contract: {} -> { suggestions: Array<{ insight: PatternInsight, estimatedHours: number, suggestedTags: string[] }> }
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  Lightbulb,
  Loader2,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../../components/Layout";
import { SovereignTimestamp } from "../../components/SovereignTimestamp";
import { usePatterns } from "../../hooks/use-patterns";
import type { PatternInsight } from "../../types";

// ─── Estimated hours per insight (simple heuristic) ───────────────────────────

function estimateHours(insight: PatternInsight): number {
  if (insight.related_activity_ids.length === 0) return 8;
  return Math.round(insight.related_activity_ids.length * 6);
}

function suggestTags(insight: PatternInsight): string[] {
  const desc = insight.description.toLowerCase();
  const tags: string[] = [];
  if (
    desc.includes("ml") ||
    desc.includes("inference") ||
    desc.includes("model")
  )
    tags.push("ml", "ai-research");
  if (
    desc.includes("blockchain") ||
    desc.includes("icp") ||
    desc.includes("web3")
  )
    tags.push("blockchain", "web3");
  if (desc.includes("quantum")) tags.push("quantum");
  if (desc.includes("optimization") || desc.includes("latency"))
    tags.push("performance");
  if (desc.includes("algorithm")) tags.push("algorithm-design");
  if (tags.length === 0) tags.push("r-and-d");
  return tags.slice(0, 4);
}

// ─── Suggestion Card ──────────────────────────────────────────────────────────

function SuggestionCard({
  insight,
  index,
  onDismiss,
  onAccept,
}: {
  insight: PatternInsight;
  index: number;
  onDismiss: (id: string) => void;
  onAccept: (insight: PatternInsight) => void;
}) {
  const estHours = estimateHours(insight);
  const tags = suggestTags(insight);
  const confidencePct = Math.round(insight.confidence_score * 100);

  return (
    <div
      className="rounded-lg border border-border bg-card p-5 space-y-4"
      data-ocid={`suggestion.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
          <Lightbulb className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm leading-snug">
            {insight.description}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="font-score text-xs text-muted-foreground">
              {insight.time_window_start} → {insight.time_window_end}
            </span>
            <span className="font-score text-xs text-muted-foreground">
              ~{estHours}h est.
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onDismiss(insight.id)}
          className="shrink-0 text-muted-foreground hover:text-foreground transition-colors p-0.5 rounded"
          aria-label="Dismiss suggestion"
          data-ocid={`suggestion.item.${index + 1}.dismiss_button`}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Confidence bar */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${confidencePct}%` }}
          />
        </div>
        <span className="font-score text-xs tabular-nums text-muted-foreground">
          {confidencePct}% confidence
        </span>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-secondary/60 px-2.5 py-0.5 font-score text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Suggested actions */}
      {insight.suggested_actions.length > 0 && (
        <ul className="space-y-1">
          {insight.suggested_actions.map((a) => (
            <li
              key={`action-${a}`}
              className="flex items-start gap-1.5 text-xs text-muted-foreground"
            >
              <span className="font-score text-primary mt-0.5 shrink-0">→</span>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Related */}
      {insight.related_activity_ids.length > 0 && (
        <div className="text-xs text-muted-foreground">
          <span className="font-score">Related: </span>
          {insight.related_activity_ids.slice(0, 3).map((id, i) => (
            <span key={id}>
              {i > 0 && ", "}
              <a
                href={`/mcp/activity/${id}`}
                className="text-primary hover:underline"
                data-ocid={`suggestion.item.${index + 1}.related_link.${i + 1}`}
              >
                {id.slice(0, 8)}…
              </a>
            </span>
          ))}
          {insight.related_activity_ids.length > 3 && (
            <span> +{insight.related_activity_ids.length - 3} more</span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-border">
        <Button
          size="sm"
          className="gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
          onClick={() => onAccept(insight)}
          data-ocid={`suggestion.item.${index + 1}.accept_button`}
        >
          <Plus className="w-3.5 h-3.5" />
          Accept → Log Activity
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-xs text-muted-foreground"
          onClick={() => onDismiss(insight.id)}
          data-ocid={`suggestion.item.${index + 1}.dismiss_secondary_button`}
        >
          <X className="w-3.5 h-3.5" />
          Dismiss
        </Button>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function MissingActivitySuggestionsPage() {
  const { insights, analyzing, runAnalysis, loadInsights } = usePatterns();
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const hasLoaded = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!hasLoaded.current) {
      hasLoaded.current = true;
      loadInsights();
    }
  }, [loadInsights]);

  // Only "likely_missed" pattern insights
  const suggestions = insights.filter(
    (i) => i.pattern_type === "likely_missed" && !dismissed.has(i.id),
  );

  const handleDismiss = (id: string) => {
    setDismissed((prev) => new Set([...prev, id]));
  };

  const handleAccept = (insight: PatternInsight) => {
    const desc = insight.description;
    const tags = suggestTags(insight).join(",");
    // Navigate to log-activity with pre-filled description as search param
    navigate({
      to: "/activities/new",
      search: { prefill_description: desc, prefill_tags: tags },
    });
  };

  const totalDismissed = dismissed.size;

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        {/* Header */}
        <div
          className="flex items-center justify-between gap-4"
          data-ocid="missing_suggestions.header"
        >
          <div>
            <h1 className="font-score text-xl font-semibold text-foreground">
              Missing Activity Suggestions
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Activities the AI agent thinks may be uncaptured based on your R&D
              patterns
            </p>
          </div>
          <Button
            onClick={runAnalysis}
            disabled={analyzing}
            variant="outline"
            className="gap-2 shrink-0"
            data-ocid="missing_suggestions.scan_button"
          >
            {analyzing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            {analyzing ? "Scanning..." : "Scan for Missing Activities"}
          </Button>
        </div>

        {/* Stats bar */}
        {(suggestions.length > 0 || totalDismissed > 0) && (
          <div className="flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
              <span className="font-score text-sm font-semibold text-foreground">
                {suggestions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                suggestion{suggestions.length !== 1 ? "s" : ""}
              </span>
            </div>
            {totalDismissed > 0 && (
              <span className="text-xs text-muted-foreground">
                {totalDismissed} dismissed
              </span>
            )}
          </div>
        )}

        {/* Loading skeleton */}
        {analyzing && (
          <div
            className="space-y-4"
            data-ocid="missing_suggestions.loading_state"
          >
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-44 rounded-lg border border-border bg-card animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!analyzing && suggestions.length === 0 && (
          <div
            className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-16 text-center"
            data-ocid="missing_suggestions.empty_state"
          >
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-3" />
            <p className="font-score text-sm font-medium text-foreground">
              No suggestions
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              {insights.length === 0
                ? "Run a scan to find potential missing activities."
                : "All suggestions have been reviewed or dismissed."}
            </p>
            <Button
              onClick={runAnalysis}
              variant="outline"
              className="mt-4 gap-2"
              disabled={analyzing}
              data-ocid="missing_suggestions.empty_scan_button"
            >
              <Search className="w-4 h-4" />
              Scan for Missing Activities
            </Button>
          </div>
        )}

        {/* Suggestion cards */}
        {!analyzing && suggestions.length > 0 && (
          <div className="space-y-4" data-ocid="missing_suggestions.card_list">
            {suggestions.map((insight, idx) => (
              <SuggestionCard
                key={insight.id}
                insight={insight}
                index={idx}
                onDismiss={handleDismiss}
                onAccept={handleAccept}
              />
            ))}
          </div>
        )}

        {/* Footer note */}
        <p className="text-xs text-muted-foreground">
          Suggestions are generated by analyzing patterns in your approved and
          submitted activities. Accepting a suggestion navigates to the Log
          Activity form with the description pre-filled.
        </p>
      </div>
    </Layout>
  );
}
