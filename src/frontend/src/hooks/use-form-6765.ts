import { createActor } from "@/backend";
import { type Form6765Data, Form6765Status } from "@/backend";
import { useBackend } from "@/hooks/use-backend";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import type { Form6765Field } from "../types";

export type { Form6765Data };

export function useMyForms() {
  const { actor, isFetching } = useBackend();
  return useQuery<Form6765Data[]>({
    queryKey: ["forms-6765"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_forms();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGenerateForm6765() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<
    Form6765Data,
    Error,
    { periodStart: string; periodEnd: string }
  >({
    mutationFn: async ({ periodStart, periodEnd }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.generate_form_6765(periodStart, periodEnd);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["forms-6765"] }),
  });
}

export function useMarkFormReady() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<Form6765Data, Error, string>({
    mutationFn: async (formId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.mark_form_ready(formId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["forms-6765"] }),
  });
}

export function formStatusColor(status: Form6765Status): string {
  switch (status) {
    case Form6765Status.ready:
      return "bg-eligible text-eligible border-eligible";
    case Form6765Status.submitted:
      return "bg-primary/20 text-primary border-primary/40";
    case Form6765Status.draft:
      return "bg-borderline text-borderline border-borderline";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

export function formStatusLabel(status: Form6765Status): string {
  switch (status) {
    case Form6765Status.ready:
      return "Ready";
    case Form6765Status.submitted:
      return "Submitted";
    case Form6765Status.draft:
      return "Draft";
    default:
      return "Unknown";
  }
}

export { Form6765Status };
// ---------------------------------------------------------------------------
// Local-state hook for Form 6765 mock generation, PDF export, markReady
// Used by Form6765Page and MCP Form6765PreviewPage before backend wiring.
// ---------------------------------------------------------------------------

function buildMockFormFields(periodStart: string, periodEnd: string) {
  const a = (id: string, label: string, value: string): Form6765Field => ({
    field_id: id,
    field_label: label,
    value,
    is_auto_populated: true,
    is_required: true,
  });
  const m = (id: string, label: string, required = false): Form6765Field => ({
    field_id: id,
    field_label: label,
    value: undefined,
    is_auto_populated: false,
    is_required: required,
  });
  return {
    id: `form_${Date.now()}`,
    user_principal: "2vxsx-fae",
    period_start: periodStart,
    period_end: periodEnd,
    part_one_fields: [
      a("1a", "Current Year QRE Wages", "48500"),
      a("1b", "Current Year QRE Supplies", "3200"),
      a("1c", "Contract Research (65%)", "6435"),
      a("1d", "Total Current Year QRE", "58135"),
      m("2", "Fixed-base percentage", true),
      m("3", "Average annual gross receipts (4 years)", true),
      a("4", "Base amount", "29067"),
      a("5", "QRE minus base amount", "29068"),
      a("6", "20% regular credit", "5813"),
    ],
    part_two_fields: [
      m("7", "Alternative Simplified Credit elected?"),
      a("8a", "ASC: Current Year QRE", "58135"),
      m("8b", "ASC: Average QRE (prior 3 years)"),
      a("9", "ASC: 14% credit", "0"),
    ],
    part_three_fields: [
      m("10", "Qualified organization base research expenses"),
      m("11", "Credit for increasing research activities"),
      m("12", "Basic research payments"),
    ],
    credit_computation: {
      base_amount: 29067,
      fixed_base_percentage: 0.16,
      gross_receipts: 181669,
      computed_credit: 5813,
      qre_breakdown: {
        wages: 48500,
        supplies: 3200,
        contractors: 9900,
        total_qre: 58135,
      },
    },
    narrative: `During ${periodStart} to ${periodEnd}, InfluWealth Consult LLC conducted qualified research under IRC Section 41. Activities satisfy the four-part test. Total QRE: $58,135. Estimated credit: $5,813.`,
    generated_at: BigInt(Date.now()) * BigInt(1_000_000),
    status: Form6765Status.draft,
  };
}

export function useForm6765Local() {
  const [localForms, setLocalForms] = useState<Form6765Data[]>([]);
  const [generating, setGenerating] = useState(false);
  const [currentForm, setCurrentForm] = useState<Form6765Data | null>(null);
  const [genError, setGenError] = useState<string | null>(null);

  const generateForm = useCallback(
    async (periodStart: string, periodEnd: string) => {
      setGenerating(true);
      setGenError(null);
      try {
        const form = buildMockFormFields(
          periodStart,
          periodEnd,
        ) as Form6765Data;
        setLocalForms((prev) => [form, ...prev]);
        setCurrentForm(form);
        return form;
      } catch (err) {
        setGenError(
          err instanceof Error ? err.message : "Failed to generate form",
        );
        return null;
      } finally {
        setGenerating(false);
      }
    },
    [],
  );

  const exportPDF = useCallback((form: Form6765Data) => {
    const rows = (fields: Form6765Field[]) =>
      fields
        .map(
          (f) =>
            `<tr><td>${f.field_id}</td><td>${f.field_label}</td>` +
            `<td>${f.value ?? "-"}</td>` +
            `<td>${f.is_auto_populated ? "Auto" : "Manual"}</td></tr>`,
        )
        .join("");
    const tbl = (title: string, fields: Form6765Field[]) =>
      `<h2>${title}</h2><table><tr><th>Field</th><th>Label</th><th>Value</th><th>Source</th></tr>${rows(fields)}</table>`;
    const html = [
      "<!DOCTYPE html><html><head><meta charset='UTF-8'>",
      `<title>IRS Form 6765 - ${form.period_start} to ${form.period_end}</title>`,
      "<style>body{font-family:Arial,sans-serif;font-size:11pt;margin:40px}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{padding:6px 8px;border:1px solid #ccc}th{background:#f0f0f0}</style>",
      "</head><body>",
      "<h1>IRS Form 6765 - Credit for Increasing Research Activities</h1>",
      `<p><strong>Period:</strong> ${form.period_start} to ${form.period_end}</p>`,
      `<p><strong>Computed Credit:</strong> ${form.credit_computation.computed_credit.toLocaleString()}</p>`,
      tbl("Part I - Regular Credit", form.part_one_fields),
      tbl("Part II - Alternative Simplified Credit", form.part_two_fields),
      tbl("Part III - Basic Research Payments", form.part_three_fields),
      `<h2>Narrative</h2><p>${form.narrative}</p>`,
      "</body></html>",
    ].join("");
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
      win.print();
    }
  }, []);

  const markReadyLocal = useCallback((formId: string) => {
    setLocalForms((prev) =>
      prev.map((f) =>
        f.id === formId ? { ...f, status: Form6765Status.ready } : f,
      ),
    );
    setCurrentForm((prev) =>
      prev && prev.id === formId
        ? { ...prev, status: Form6765Status.ready }
        : prev,
    );
  }, []);

  return {
    localForms,
    generating,
    currentForm,
    setCurrentForm,
    genError,
    generateForm,
    exportPDF,
    markReadyLocal,
  };
}
