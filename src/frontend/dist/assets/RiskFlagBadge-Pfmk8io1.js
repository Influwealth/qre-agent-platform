import { j as jsxRuntimeExports, e as cn } from "./index-Lg3DXElI.js";
const SEVERITY_ORDER = {
  high: 3,
  medium: 2,
  low: 1
};
const SEVERITY_STYLES = {
  high: {
    pill: "bg-ineligible text-ineligible border-ineligible",
    prefix: "⚠ HIGH"
  },
  medium: {
    pill: "bg-borderline text-borderline border-borderline",
    prefix: "⚡ MED"
  },
  low: {
    pill: "bg-primary/15 text-primary border-primary/30",
    prefix: "ℹ LOW"
  }
};
function normalizeSeverity(sev) {
  if (sev === "high" || sev === "medium" || sev === "low") return sev;
  return "low";
}
function topSeverity(flags) {
  return flags.reduce((top, f) => {
    const s = normalizeSeverity(
      typeof f.severity === "string" ? f.severity : "low"
    );
    return SEVERITY_ORDER[s] > SEVERITY_ORDER[top] ? s : top;
  }, "low");
}
function RiskFlagBadge({ flags, compact = false }) {
  if (flags.length === 0) return null;
  if (compact) {
    const sev = topSeverity(flags);
    const style = SEVERITY_STYLES[sev];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold tracking-wide",
          style.pill
        ),
        "data-ocid": "risk_flag.compact",
        children: [
          flags.length,
          " ",
          flags.length === 1 ? "risk" : "risks"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", "data-ocid": "risk_flag.list", children: flags.map((flag, i) => {
    const sev = normalizeSeverity(
      typeof flag.severity === "string" ? flag.severity : "low"
    );
    const style = SEVERITY_STYLES[sev];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-score text-xs font-medium",
          style.pill
        ),
        title: flag.description,
        "data-ocid": `risk_flag.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 font-semibold tracking-wide", children: style.prefix }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[200px]", children: flag.description })
        ]
      },
      `${flag.severity}-${i}`
    );
  }) });
}
export {
  RiskFlagBadge as R
};
