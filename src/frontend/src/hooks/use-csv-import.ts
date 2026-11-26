import {
  type CSVColumnMapping,
  type CSVImportHistory,
  type CSVImportPreview,
  CSVImportStatus,
  CSVRowStatus,
} from "@/backend";
import { useBackend } from "@/hooks/use-backend";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type { CSVImportHistory, CSVImportPreview };

export function useCSVImportHistory() {
  const { actor, isFetching } = useBackend();
  return useQuery<CSVImportHistory[]>({
    queryKey: ["csv-imports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_csv_imports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePreviewCSVImport() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<
    CSVImportPreview,
    Error,
    { fileName: string; rawCsv: string; mapping: CSVColumnMapping }
  >({
    mutationFn: async ({ fileName, rawCsv, mapping }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.preview_csv_import(fileName, rawCsv, mapping);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["csv-imports"] }),
  });
}

export function useConfirmCSVImport() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation<
    CSVImportHistory,
    Error,
    { importId: string; programId: string | null }
  >({
    mutationFn: async ({ importId, programId }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.confirm_csv_import(importId, programId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["csv-imports"] });
      qc.invalidateQueries({ queryKey: ["activities"] });
    },
  });
}

export function useExportImportErrors() {
  const { actor } = useBackend();
  return useMutation<string, Error, string>({
    mutationFn: async (importId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.export_import_errors(importId);
    },
  });
}

export function rowStatusLabel(status: CSVRowStatus): string {
  switch (status) {
    case CSVRowStatus.valid:
      return "Valid";
    case CSVRowStatus.warning:
      return "Warning";
    case CSVRowStatus.invalid:
      return "Invalid";
    default:
      return "Unknown";
  }
}

export function importStatusLabel(status: CSVImportStatus): string {
  switch (status) {
    case CSVImportStatus.completed:
      return "Completed";
    case CSVImportStatus.processing:
      return "Processing";
    case CSVImportStatus.partial:
      return "Partial";
    case CSVImportStatus.error:
      return "Error";
    default:
      return "Unknown";
  }
}

export function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const SAMPLE_CSV = `description,hours,date,project,wages,supplies,contractors,tags,program_id
"Developed novel machine learning algorithm to improve inference latency by 40% — investigated multiple architecture approaches under uncertainty",20,2025-01-15,"AI Inference Engine",3000,500,,"ml,algorithm",
"Designed and prototyped distributed canister architecture for ICP deployment — experimented with multiple consensus strategies",35,2025-02-10,"ICP Platform R&D",5250,0,1200,"architecture,blockchain",
"Researched cryptographic proof systems for zero-knowledge validation — explored novel theorem proving approaches with uncertain outcomes",12,2025-03-01,"ZK Research",1800,0,0,"security,algorithm",`;

export function rowStatusColor(status: string): string {
  if (status === "valid") return "text-green-500";
  if (status === "warning") return "text-amber-500";
  return "text-red-500";
}

export function importStatusColor(status: string): string {
  if (status === "completed") return "bg-green-500/20 text-green-400";
  if (status === "partial") return "bg-amber-500/20 text-amber-400";
  if (status === "error") return "bg-red-500/20 text-red-400";
  return "bg-indigo-500/20 text-indigo-400";
}

export { CSVImportStatus, CSVRowStatus };
