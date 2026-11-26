import { cn } from "@/lib/utils";
import type { RiskFlag } from "@/types";
import { RiskFlagBadge } from "./RiskFlagBadge";

interface AIReasoningBlockProps {
  reasoning: string;
  suggestions: string[];
  riskFlags: RiskFlag[];
  isMock: boolean;
  loading?: boolean;
}

export function AIReasoningBlock({
  reasoning,
  suggestions,
  riskFlags,
  isMock,
  loading = false,
}: AIReasoningBlockProps) {
  if (loading) {
    return (
      <div
        className="ai-reasoning-block space-y-3 animate-pulse"
        data-ocid="ai_reasoning.loading_state"
      >
        <div className="flex items-center gap-2">
          <div className="h-4 w-24 rounded bg-secondary/60" />
          <div className="h-4 w-14 rounded bg-secondary/40" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-secondary/50" />
          <div className="h-3 w-5/6 rounded bg-secondary/50" />
          <div className="h-3 w-4/6 rounded bg-secondary/40" />
        </div>
        <p className="font-score text-xs text-muted-foreground">
          Analyzing activity...
        </p>
      </div>
    );
  }

  return (
    <div
      className="ai-reasoning-block space-y-4"
      data-ocid="ai_reasoning.block"
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="font-score text-xs font-semibold uppercase tracking-widest text-primary">
          ✦ AI Analysis
        </span>
        {isMock && (
          <span
            className={cn(
              "inline-flex items-center rounded border px-1.5 py-0.5",
              "border-border bg-secondary/60 font-score text-xs text-muted-foreground",
            )}
            data-ocid="ai_reasoning.mock_badge"
          >
            Mock
          </span>
        )}
      </div>

      {/* Reasoning */}
      <div className="space-y-1.5" data-ocid="ai_reasoning.reasoning_section">
        <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
          Reasoning
        </p>
        {reasoning ? (
          <p className="text-sm text-foreground leading-relaxed">{reasoning}</p>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No AI analysis available
          </p>
        )}
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div
          className="space-y-1.5"
          data-ocid="ai_reasoning.suggestions_section"
        >
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Suggestions
          </p>
          <ul className="space-y-1">
            {suggestions.map((s, i) => (
              <li
                key={`sug-${s.slice(0, 20)}`}
                className="flex items-start gap-1.5 text-sm text-foreground"
                data-ocid={`ai_reasoning.suggestion.${i + 1}`}
              >
                <span className="shrink-0 font-score text-primary mt-0.5">
                  →
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Risk Flags */}
      {riskFlags.length > 0 && (
        <div
          className="space-y-1.5"
          data-ocid="ai_reasoning.risk_flags_section"
        >
          <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Risk Flags
          </p>
          <RiskFlagBadge flags={riskFlags} />
        </div>
      )}
    </div>
  );
}
