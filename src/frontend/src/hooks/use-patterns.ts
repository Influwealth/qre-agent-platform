import { useCallback, useState } from "react";
import type { PatternInsight } from "../types";
import { PatternType } from "../types";

const now = new Date();
const threeMonthsAgo = new Date(now);
threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
const windowStart = threeMonthsAgo.toISOString().split("T")[0];
const windowEnd = now.toISOString().split("T")[0];

const MOCK_INSIGHTS: PatternInsight[] = [
  {
    id: "insight_1",
    user_principal: "2vxsx-fae",
    org_id: undefined,
    pattern_type: PatternType.hours_trend,
    description:
      "Blockchain R&D hours are up 40% this quarter compared to last quarter. Consider reviewing for uncaptured contractor hours.",
    time_window_start: windowStart,
    time_window_end: windowEnd,
    related_activity_ids: ["act_001", "act_002", "act_007"],
    suggested_actions: [
      "Review contractor invoices for R&D-eligible work",
      "Log any blockchain experimentation sessions not yet captured",
    ],
    confidence_score: 0.87,
    created_at: BigInt(Date.now()) * 1_000_000n,
  },
  {
    id: "insight_2",
    user_principal: "2vxsx-fae",
    org_id: undefined,
    pattern_type: PatternType.vague_descriptions,
    description:
      "5 activities in Project Alpha have descriptions under 80 characters. Shorter descriptions reduce IRS defensibility.",
    time_window_start: windowStart,
    time_window_end: windowEnd,
    related_activity_ids: [
      "act_003",
      "act_004",
      "act_005",
      "act_008",
      "act_009",
    ],
    suggested_actions: [
      "Edit each activity to include hypothesis, method, and outcome",
      "Target 150+ characters per description for strong IRS defensibility",
    ],
    confidence_score: 0.94,
    created_at: BigInt(Date.now() - 3600000) * 1_000_000n,
  },
  {
    id: "insight_3",
    user_principal: "2vxsx-fae",
    org_id: undefined,
    pattern_type: PatternType.likely_missed,
    description:
      "Based on similar activity patterns, you may have 3 uncaptured R&D activities in the ML inference optimization area from Q3.",
    time_window_start: windowStart,
    time_window_end: windowEnd,
    related_activity_ids: ["act_010"],
    suggested_actions: [
      "Use Retro Capture to log ML optimization experiments from Q3",
      "Check git commit history for experimentation branches during this period",
    ],
    confidence_score: 0.72,
    created_at: BigInt(Date.now() - 7200000) * 1_000_000n,
  },
  {
    id: "insight_4",
    user_principal: "2vxsx-fae",
    org_id: undefined,
    pattern_type: PatternType.high_scrutiny,
    description:
      "2 activities have quantum-adjusted scores below 60 with hours above 100. These carry elevated IRS scrutiny risk.",
    time_window_start: windowStart,
    time_window_end: windowEnd,
    related_activity_ids: ["act_006", "act_011"],
    suggested_actions: [
      "Add contemporaneous records (emails, code commits, meeting notes) for these activities",
      "Consider splitting large activities into sub-experiments with individual documentation",
    ],
    confidence_score: 0.91,
    created_at: BigInt(Date.now() - 10800000) * 1_000_000n,
  },
];

const PATTERN_LABELS: Record<PatternType, string> = {
  hours_trend: "Hours Trend",
  vague_descriptions: "Vague Descriptions",
  likely_missed: "Likely Missed Activities",
  high_scrutiny: "High IRS Scrutiny",
  credential_gap: "Credential Gap",
};

const PATTERN_BADGE_CLASSES: Record<PatternType, string> = {
  hours_trend: "bg-primary/15 text-primary",
  vague_descriptions: "bg-amber-500/15 text-amber-400",
  likely_missed: "bg-blue-500/15 text-blue-400",
  high_scrutiny: "bg-destructive/15 text-destructive",
  credential_gap: "bg-secondary text-muted-foreground",
};

export function usePatterns() {
  const [insights, setInsights] = useState<PatternInsight[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = useCallback(async () => {
    setAnalyzing(true);
    setError(null);
    try {
      // TODO: replace with actor.run_pattern_analysis() once wired
      await new Promise((r) => setTimeout(r, 1200));
      setInsights(MOCK_INSIGHTS);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  }, []);

  const loadInsights = useCallback(async () => {
    // TODO: replace with actor.list_my_insights() once wired
    setInsights(MOCK_INSIGHTS);
  }, []);

  const patternTypeLabel = (type: PatternType): string => PATTERN_LABELS[type];

  const patternTypeBadgeClass = (type: PatternType): string =>
    PATTERN_BADGE_CLASSES[type];

  return {
    insights,
    analyzing,
    error,
    runAnalysis,
    loadInsights,
    patternTypeLabel,
    patternTypeBadgeClass,
  };
}
