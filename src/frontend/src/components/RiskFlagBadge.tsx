import { cn } from "@/lib/utils";
import type { RiskFlag } from "@/types";

interface RiskFlagBadgeProps {
  flags: RiskFlag[];
  compact?: boolean;
}

type SeverityLevel = "high" | "medium" | "low";

const SEVERITY_ORDER: Record<SeverityLevel, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

const SEVERITY_STYLES: Record<SeverityLevel, { pill: string; prefix: string }> =
  {
    high: {
      pill: "bg-ineligible text-ineligible border-ineligible",
      prefix: "\u26a0 HIGH",
    },
    medium: {
      pill: "bg-borderline text-borderline border-borderline",
      prefix: "\u26a1 MED",
    },
    low: {
      pill: "bg-primary/15 text-primary border-primary/30",
      prefix: "\u2139 LOW",
    },
  };

function normalizeSeverity(sev: string): SeverityLevel {
  if (sev === "high" || sev === "medium" || sev === "low") return sev;
  return "low";
}

function topSeverity(flags: RiskFlag[]): SeverityLevel {
  return flags.reduce<SeverityLevel>((top, f) => {
    const s = normalizeSeverity(
      typeof f.severity === "string" ? f.severity : "low",
    );
    return SEVERITY_ORDER[s] > SEVERITY_ORDER[top] ? s : top;
  }, "low");
}

export function RiskFlagBadge({ flags, compact = false }: RiskFlagBadgeProps) {
  if (flags.length === 0) return null;

  if (compact) {
    const sev = topSeverity(flags);
    const style = SEVERITY_STYLES[sev];
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold tracking-wide",
          style.pill,
        )}
        data-ocid="risk_flag.compact"
      >
        {flags.length} {flags.length === 1 ? "risk" : "risks"}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5" data-ocid="risk_flag.list">
      {flags.map((flag, i) => {
        const sev = normalizeSeverity(
          typeof flag.severity === "string" ? flag.severity : "low",
        );
        const style = SEVERITY_STYLES[sev];
        return (
          <span
            key={`${flag.severity}-${i}`}
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-score text-xs font-medium",
              style.pill,
            )}
            title={flag.description}
            data-ocid={`risk_flag.item.${i + 1}`}
          >
            <span className="shrink-0 font-semibold tracking-wide">
              {style.prefix}
            </span>
            <span className="truncate max-w-[200px]">{flag.description}</span>
          </span>
        );
      })}
    </div>
  );
}
