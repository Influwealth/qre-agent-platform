import type { RiskSeverity } from "@/backend";
import { Layout } from "@/components/Layout";
import { RiskFlagBadge } from "@/components/RiskFlagBadge";
import { Button } from "@/components/ui/button";
import { useBackend } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { RDActivity, RiskFlag } from "@/types";
// JSON contract: { activityId: string } -> { activity: RDActivity, irsAnalysis: { parts: FourPartResult[], scoreBreakdown: LineItem[], riskFlags: RiskFlag[] } }
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Minus, XCircle } from "lucide-react";
import { useMemo } from "react";

// Keywords per IRC §41 four-part test
const PART_KEYWORDS: Record<string, string[]> = {
  permitted_purpose: [
    "new",
    "improve",
    "build",
    "develop",
    "create",
    "system",
    "software",
    "platform",
    "prototype",
  ],
  technological_in_nature: [
    "code",
    "algorithm",
    "ai",
    "machine learning",
    "blockchain",
    "api",
    "database",
    "canister",
    "icp",
    "quantum",
    "data",
    "compute",
  ],
  elimination_of_uncertainty: [
    "uncertain",
    "problem",
    "challenge",
    "research",
    "explore",
    "test",
    "debug",
    "investigate",
    "figure out",
  ],
  process_of_experimentation: [
    "experiment",
    "iterate",
    "prototype",
    "trial",
    "benchmark",
    "validate",
    "proof of concept",
    "version",
    "refine",
  ],
};

const PART_LABELS: Record<string, string> = {
  permitted_purpose: "Permitted Purpose",
  technological_in_nature: "Technological in Nature",
  elimination_of_uncertainty: "Elimination of Uncertainty",
  process_of_experimentation: "Process of Experimentation",
};

const PART_DESCRIPTIONS: Record<string, string> = {
  permitted_purpose:
    "The activity must be intended to develop a new or improved component — product, process, technique, formula, invention, or software.",
  technological_in_nature:
    "The process of experimentation must fundamentally rely on principles of physical, biological, or computer science or engineering.",
  elimination_of_uncertainty:
    "There must be uncertainty at the outset about the capability, method, or appropriate design of the component.",
  process_of_experimentation:
    "The taxpayer must evaluate alternatives through simulation, modeling, systematic trial and error, or similar methods.",
};

function matchKeywords(text: string, keywords: string[]): string[] {
  const lower = text.toLowerCase();
  return keywords.filter((kw) => lower.includes(kw));
}

interface LineItem {
  label: string;
  value: number;
  type: "+" | "-" | "=";
}

function buildScoreBreakdown(activity: RDActivity): LineItem[] {
  const {
    four_part_test_result: ft,
    hours_spent: h,
    description: d,
    agent_reasoning,
  } = activity;
  const parts = [
    ft.permitted_purpose,
    ft.technological_in_nature,
    ft.elimination_of_uncertainty,
    ft.process_of_experimentation,
  ];
  const passed = parts.filter(Boolean).length;
  const base = (passed / 4) * 80;
  const text = `${d} ${agent_reasoning}`.toLowerCase();

  const items: LineItem[] = [
    {
      label: `Four-Part Test (${passed}/4 passed) × 80`,
      value: base,
      type: "=",
    },
  ];
  if (text.includes("hypothesis"))
    items.push({ label: "Hypothesis documented", value: 5, type: "+" });
  if (text.includes("result"))
    items.push({ label: "Results documented", value: 5, type: "+" });
  if (text.includes("novel"))
    items.push({ label: "Novel approach identified", value: 5, type: "+" });
  if (h >= 10)
    items.push({ label: "Significant hours (≥10)", value: 5, type: "+" });
  const penalties = [
    "routine",
    "maintenance",
    "clerical",
    "admin",
    "marketing",
  ];
  const penaltyHits = penalties.filter((p) => text.includes(p));
  if (penaltyHits.length)
    items.push({
      label: `Non-R&D keywords: ${penaltyHits.join(", ")}`,
      value: 15,
      type: "-",
    });
  if (h > 320)
    items.push({ label: "Overclaim flag (>320 hrs)", value: 10, type: "-" });

  const classical = Math.max(
    0,
    Math.min(
      100,
      items.reduce(
        (acc, it) =>
          it.type === "-"
            ? acc - it.value
            : acc + (it.type === "+" ? it.value : 0),
        base,
      ),
    ),
  );
  const adjustment =
    activity.quantum_adjusted_score - activity.eligibility_score;
  items.push({ label: "Classical Score", value: classical, type: "=" });
  items.push({
    label: "Quantum Adjustment (entanglement + context)",
    value: Math.abs(adjustment),
    type: adjustment >= 0 ? "+" : "-",
  });
  items.push({
    label: "Quantum-Adjusted Score",
    value: activity.quantum_adjusted_score,
    type: "=",
  });
  return items;
}

export function IRSReasoningPage() {
  const search = useSearch({ from: "/mcp/irs-reasoning" });
  const activityId = (search as Record<string, string>).activityId ?? "";
  const navigate = useNavigate();
  const { actor, isFetching } = useBackend();

  const { data: activity, isLoading } = useQuery<RDActivity | null>({
    queryKey: ["activity", activityId],
    queryFn: async () => {
      if (!actor || !activityId) return null;
      const all = await actor.list_my_activities(null, null);
      return all.find((a) => a.id === activityId) ?? null;
    },
    enabled: !!actor && !isFetching && !!activityId,
  });

  const riskFlags = useMemo<RiskFlag[]>(() => {
    if (!activity) return [];
    return activity.ai_risk_flags.map(
      (f): RiskFlag => ({
        severity: f.severity as RiskSeverity,
        description: f.description,
      }),
    );
  }, [activity]);

  const scoreBreakdown = useMemo(
    () => (activity ? buildScoreBreakdown(activity) : []),
    [activity],
  );

  if (!activityId) {
    return (
      <Layout>
        <div
          className="p-6 flex flex-col items-center justify-center py-24"
          data-ocid="mcp.irs_reasoning.empty_state"
        >
          <span className="font-score text-4xl mb-4">⚖️</span>
          <p className="font-score text-sm font-semibold text-foreground">
            Select an activity to view IRS analysis
          </p>
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Navigate here from the Activity List using the IRS button.
          </p>
          <Link to="/mcp/activities">
            <Button
              variant="outline"
              size="sm"
              data-ocid="mcp.irs_reasoning.go_to_list_button"
            >
              Go to Activity List
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div
        className="p-6 space-y-6 max-w-4xl mx-auto"
        data-ocid="mcp.irs_reasoning.page"
      >
        {/* Back */}
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2"
          onClick={() => navigate({ to: "/mcp/activities" })}
          data-ocid="mcp.irs_reasoning.back_button"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Activity List
        </Button>

        {/* Page header */}
        <div className="rounded-lg border border-border bg-card p-5 space-y-1">
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            IRS §41 Analysis
          </p>
          {isLoading ? (
            <div className="h-6 w-64 rounded bg-secondary/50 animate-pulse" />
          ) : (
            <h1 className="text-lg font-semibold text-foreground">
              {activity?.title ?? "Unknown Activity"}
            </h1>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 rounded-lg bg-secondary/40 animate-pulse"
              />
            ))}
          </div>
        ) : !activity ? (
          <div
            className="rounded-lg border border-border bg-card p-8 text-center"
            data-ocid="mcp.irs_reasoning.not_found"
          >
            <p className="font-score text-sm text-muted-foreground">
              Activity not found.
            </p>
          </div>
        ) : (
          <>
            {/* Section 1 – Four-Part Test detailed grid */}
            <div className="rounded-lg border border-border bg-card p-5 space-y-4">
              <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Four-Part Test — Detailed Breakdown
              </p>
              <div className="space-y-3">
                {Object.keys(PART_KEYWORDS).map((key) => {
                  const passed = activity.four_part_test_result[
                    key as keyof typeof activity.four_part_test_result
                  ] as boolean;
                  const matched = matchKeywords(
                    `${activity.description} ${activity.title}`,
                    PART_KEYWORDS[key],
                  );
                  return (
                    <div
                      key={key}
                      className="rounded-md border border-border bg-secondary/30 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        {passed ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-eligible" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0 text-ineligible" />
                        )}
                        <span
                          className={cn(
                            "font-score text-sm font-semibold",
                            passed ? "text-eligible" : "text-ineligible",
                          )}
                        >
                          {PART_LABELS[key]}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {PART_DESCRIPTIONS[key]}
                      </p>
                      {matched.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <span className="font-score text-xs text-muted-foreground">
                            Matched:
                          </span>
                          {matched.map((kw) => (
                            <span
                              key={kw}
                              className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-score text-xs text-primary"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}
                      {matched.length === 0 && (
                        <p className="font-score text-xs text-muted-foreground italic">
                          No qualifying keywords detected in description.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 2 – Score Breakdown */}
            <div className="rounded-lg border border-border bg-card p-5 space-y-4">
              <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Score Breakdown
              </p>
              <div className="rounded-md border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-secondary/40 border-b border-border">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-score uppercase tracking-widest text-muted-foreground">
                        Component
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-score uppercase tracking-widest text-muted-foreground">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {scoreBreakdown.map((item) => (
                      <tr
                        key={`score-${item.label}`}
                        className={cn(
                          item.type === "="
                            ? "bg-secondary/20 font-semibold"
                            : "",
                        )}
                      >
                        <td className="px-4 py-2.5 text-sm text-foreground">
                          {item.label}
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <span
                            className={cn(
                              "font-score text-sm tabular-nums",
                              item.type === "+" && "text-eligible",
                              item.type === "-" && "text-ineligible",
                              item.type === "=" && "text-foreground",
                            )}
                          >
                            {item.type === "+"
                              ? "+"
                              : item.type === "-"
                                ? "−"
                                : ""}
                            {item.value.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 3 – Risk Assessment */}
            {riskFlags.length > 0 && (
              <div className="rounded-lg border border-border bg-card p-5 space-y-3">
                <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Risk Assessment
                </p>
                <RiskFlagBadge flags={riskFlags} compact={false} />
              </div>
            )}

            {/* Section 4 – Compliance Summary */}
            <div className="rounded-lg border border-border bg-card p-5 space-y-3">
              <p className="font-score text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Compliance Summary
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {activity.ai_reasoning ??
                  activity.agent_reasoning ??
                  `This activity achieved a quantum-adjusted score of ${activity.quantum_adjusted_score.toFixed(1)}, 
                  qualifying as ${
                    activity.eligibility_label === "eligible"
                      ? "eligible for IRC §41 R&D credit"
                      : activity.eligibility_label === "borderline"
                        ? "borderline — additional documentation recommended"
                        : "ineligible under IRC §41 criteria"
                  }. ${
                    [
                      activity.four_part_test_result.permitted_purpose,
                      activity.four_part_test_result.technological_in_nature,
                      activity.four_part_test_result.elimination_of_uncertainty,
                      activity.four_part_test_result.process_of_experimentation,
                    ].filter(Boolean).length
                  } of 4 four-part test criteria were satisfied.`}
              </p>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
