import {
  type CSVColumnMapping,
  CSVImportHistory,
  type CSVImportPreview,
} from "@/backend";
import { Layout } from "@/components/Layout";
import { SovereignTimestamp } from "@/components/SovereignTimestamp";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/use-auth";
import {
  CSVImportStatus,
  CSVRowStatus,
  SAMPLE_CSV,
  downloadCSV,
  importStatusColor,
  importStatusLabel,
  rowStatusColor,
  rowStatusLabel,
  useCSVImportHistory,
  useConfirmCSVImport,
  useExportImportErrors,
  usePreviewCSVImport,
} from "@/hooks/use-csv-import";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

const EXPECTED_COLUMNS = [
  { key: "description" as const, label: "Description", required: true },
  { key: "hours" as const, label: "Hours", required: true },
  { key: "date" as const, label: "Date", required: false },
  { key: "project" as const, label: "Project", required: false },
  { key: "wages" as const, label: "Wages ($)", required: false },
  { key: "supplies" as const, label: "Supplies ($)", required: false },
  { key: "contractors" as const, label: "Contractors ($)", required: false },
  { key: "tags" as const, label: "Tags", required: false },
  { key: "program_id" as const, label: "Program ID", required: false },
];

const PAGE_SIZE = 25;

function parseCSVHeaders(raw: string): string[] {
  const firstLine = raw.split("\n")[0] ?? "";
  return firstLine.split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
}

function StatusPill({
  status,
  label,
}: { status: CSVRowStatus | CSVImportStatus; label: string }) {
  let cls = "bg-muted text-muted-foreground border-border";
  if (status === CSVRowStatus.valid || status === CSVImportStatus.completed) {
    cls = "bg-eligible text-eligible border-eligible";
  } else if (
    status === CSVRowStatus.warning ||
    status === CSVImportStatus.partial
  ) {
    cls = "bg-borderline text-borderline border-borderline";
  } else if (
    status === CSVRowStatus.invalid ||
    status === CSVImportStatus.error
  ) {
    cls = "bg-ineligible text-ineligible border-ineligible";
  } else if (status === CSVImportStatus.processing) {
    cls = "bg-primary/20 text-primary border-primary/40";
  }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-score font-medium tracking-wide",
        cls,
      )}
    >
      {label}
    </span>
  );
}

export function CSVImportPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [rawCsv, setRawCsv] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [mapping, setMapping] = useState<Partial<CSVColumnMapping>>({});
  const [preview, setPreview] = useState<CSVImportPreview | null>(null);
  const [previewPage, setPreviewPage] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const previewMutation = usePreviewCSVImport();
  const confirmMutation = useConfirmCSVImport();
  const exportMutation = useExportImportErrors();
  const { data: history = [], isLoading: historyLoading } =
    useCSVImportHistory();

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setPreview(null);
    setPreviewPage(0);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = (e.target?.result as string) ?? "";
      setRawCsv(text);
      const hdrs = parseCSVHeaders(text);
      setHeaders(hdrs);
      // Auto-map matching header names
      const autoMap: Partial<CSVColumnMapping> = {};
      for (const col of EXPECTED_COLUMNS) {
        const match = hdrs.find(
          (h) => h.toLowerCase() === col.key.toLowerCase(),
        );
        if (match) (autoMap as Record<string, string>)[col.key] = match;
      }
      setMapping(autoMap);
    };
    reader.readAsText(f);
  }, []);

  const onDropzone = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped?.name.endsWith(".csv")) handleFile(dropped);
    },
    [handleFile],
  );

  const handlePreview = async () => {
    if (!file || !rawCsv) return;
    const m = mapping as CSVColumnMapping;
    if (!m.description || !m.hours) return;
    const result = await previewMutation.mutateAsync({
      fileName: file.name,
      rawCsv,
      mapping: m,
    });
    setPreview(result);
    setPreviewPage(0);
  };

  const handleConfirm = async () => {
    if (!preview) return;
    await confirmMutation.mutateAsync({
      importId: preview.import_id,
      programId: (mapping as CSVColumnMapping).program_id ?? null,
    });
    setConfirmOpen(false);
    setFile(null);
    setRawCsv("");
    setPreview(null);
    setMapping({});
    setHeaders([]);
  };

  const handleExportErrors = async (importId: string) => {
    const csv = await exportMutation.mutateAsync(importId);
    downloadCSV(`import-errors-${importId}.csv`, csv);
  };

  const pagedRows = preview
    ? preview.rows.slice(previewPage * PAGE_SIZE, (previewPage + 1) * PAGE_SIZE)
    : [];
  const totalPages = preview ? Math.ceil(preview.rows.length / PAGE_SIZE) : 0;

  const mappingIsValid =
    !!(mapping as CSVColumnMapping).description &&
    !!(mapping as CSVColumnMapping).hours;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="font-score text-2xl font-bold text-foreground">
            Batch R&amp;D Activity Import
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload a CSV file to bulk-import R&amp;D activities. Each row is
            classified automatically using the IRC §41 engine.
          </p>
        </div>

        {/* ── Section 1: Upload ── */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            1 — Upload CSV
          </h2>

          {/* Drop zone */}
          <button
            type="button"
            data-ocid="csv_import.dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDropzone}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "w-full flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 cursor-pointer transition-smooth",
              dragging
                ? "border-primary bg-primary/5"
                : "border-indigo-500/40 hover:border-primary hover:bg-primary/5",
            )}
            aria-label="CSV file upload dropzone"
          >
            <Upload className="w-8 h-8 text-muted-foreground" />
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Drag &amp; drop a CSV file here
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                or click to browse files
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />
          </button>

          {/* Selected file */}
          {file && (
            <div className="flex items-center justify-between rounded-md bg-secondary/40 px-4 py-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  {file.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                  setRawCsv("");
                  setPreview(null);
                  setHeaders([]);
                  setMapping({});
                }}
                className="text-muted-foreground hover:text-foreground transition-smooth"
                aria-label="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Format hint */}
          <div className="rounded-md bg-secondary/30 px-4 py-3 text-xs text-muted-foreground">
            <span className="font-score text-foreground">
              Required columns:
            </span>{" "}
            description, hours <span className="opacity-60">·</span>{" "}
            <span className="font-score text-foreground">Optional:</span> date,
            project, wages, supplies, contractors, tags, program_id
          </div>

          {/* Download sample */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-ocid="csv_import.download_sample_button"
            onClick={() => downloadCSV("sample-qre-import.csv", SAMPLE_CSV)}
            className="gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            Download Sample CSV
          </Button>
        </div>

        {/* ── Section 2: Column Mapping ── */}
        {file && headers.length > 0 && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
              2 — Map Columns
            </h2>
            <p className="text-xs text-muted-foreground">
              Match your CSV columns to the expected fields.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {EXPECTED_COLUMNS.map((col) => (
                <div key={col.key} className="space-y-1">
                  <label
                    htmlFor={`map-${col.key}`}
                    className="text-xs font-score text-muted-foreground"
                  >
                    {col.label}
                    {col.required && (
                      <span className="text-ineligible ml-0.5">*</span>
                    )}
                  </label>
                  <select
                    id={`map-${col.key}`}
                    data-ocid={`csv_import.mapping_${col.key}_select`}
                    value={(mapping as Record<string, string>)[col.key] ?? ""}
                    onChange={(e) =>
                      setMapping((prev) => ({
                        ...prev,
                        [col.key]: e.target.value || undefined,
                      }))
                    }
                    className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="">-- Not mapped --</option>
                    {headers.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="button"
                data-ocid="csv_import.preview_button"
                onClick={handlePreview}
                disabled={!mappingIsValid || previewMutation.isPending}
                className="gap-2"
              >
                {previewMutation.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : null}
                {previewMutation.isPending ? "Analyzing..." : "Preview Import"}
              </Button>
              {!mappingIsValid && (
                <p className="text-xs text-ineligible">
                  Description and Hours are required.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── Section 3: Preview ── */}
        {preview && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
              3 — Review &amp; Confirm
            </h2>

            {/* Summary bar */}
            <div className="flex flex-wrap gap-3">
              <span className="rounded-md bg-secondary/40 px-3 py-1.5 text-xs font-score">
                Total:{" "}
                <span className="text-foreground font-semibold">
                  {Number(preview.total_rows)}
                </span>
              </span>
              <span className="rounded-md px-3 py-1.5 text-xs font-score bg-eligible/10 text-eligible border border-eligible/30">
                Valid:{" "}
                <span className="font-semibold">
                  {Number(preview.valid_rows)}
                </span>
              </span>
              <span className="rounded-md px-3 py-1.5 text-xs font-score bg-borderline/10 text-borderline border border-borderline/30">
                Warnings:{" "}
                <span className="font-semibold">
                  {Number(preview.warning_rows)}
                </span>
              </span>
              <span className="rounded-md px-3 py-1.5 text-xs font-score bg-ineligible/10 text-ineligible border border-ineligible/30">
                Errors:{" "}
                <span className="font-semibold">
                  {Number(preview.invalid_rows)}
                </span>
              </span>
            </div>

            {/* Legend */}
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-eligible" /> Valid
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-borderline" /> Warning
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-ineligible" /> Invalid
              </span>
            </div>

            {/* Preview table */}
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-secondary/40">
                    <th className="px-3 py-2 text-left font-score text-muted-foreground w-10">
                      #
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground w-24">
                      Status
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Description
                    </th>
                    <th className="px-3 py-2 text-right font-score text-muted-foreground w-16">
                      Hours
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Reasons
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pagedRows.map((row, idx) => {
                    const globalIdx = previewPage * PAGE_SIZE + idx;
                    const parts = row.raw_data.split(",");
                    const desc = (parts[0] ?? "")
                      .replace(/^"|"$/g, "")
                      .substring(0, 60);
                    const hrs = parts[1] ?? "";
                    return (
                      <tr
                        key={`${globalIdx}`}
                        data-ocid={`csv_import.preview_row.${globalIdx + 1}`}
                        className="border-b border-border last:border-0 hover:bg-secondary/20"
                      >
                        <td className="px-3 py-2 font-score text-muted-foreground">
                          {Number(row.row_number)}
                        </td>
                        <td className="px-3 py-2">
                          <StatusPill
                            status={row.status}
                            label={rowStatusLabel(row.status)}
                          />
                        </td>
                        <td className="px-3 py-2 text-foreground max-w-xs truncate">
                          {desc}
                          {desc.length === 60 ? "…" : ""}
                        </td>
                        <td className="px-3 py-2 text-right font-score text-foreground">
                          {hrs}
                        </td>
                        <td className="px-3 py-2 text-muted-foreground">
                          {row.reasons.join(" · ")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Page {previewPage + 1} of {totalPages}
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="csv_import.pagination_prev"
                    onClick={() => setPreviewPage((p) => Math.max(0, p - 1))}
                    disabled={previewPage === 0}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="csv_import.pagination_next"
                    onClick={() =>
                      setPreviewPage((p) => Math.min(totalPages - 1, p + 1))
                    }
                    disabled={previewPage === totalPages - 1}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center gap-3 pt-2">
              {Number(preview.invalid_rows) > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  data-ocid="csv_import.export_errors_button"
                  onClick={() => handleExportErrors(preview.import_id)}
                  disabled={exportMutation.isPending}
                  className="gap-2"
                >
                  {exportMutation.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  Export Error Report
                </Button>
              )}
              <Button
                type="button"
                data-ocid="csv_import.confirm_import_button"
                onClick={() => setConfirmOpen(true)}
                disabled={Number(preview.valid_rows) === 0}
                className="gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirm Import ({Number(preview.valid_rows)} activities)
              </Button>
            </div>
          </div>
        )}

        {/* ── Confirm Modal ── */}
        {confirmOpen && preview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div
              data-ocid="csv_import.dialog"
              className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl mx-4"
            >
              <h3 className="font-score text-base font-semibold text-foreground">
                Confirm Import
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                This will create{" "}
                <span className="font-score font-semibold text-primary">
                  {Number(preview.valid_rows)}
                </span>{" "}
                {Number(preview.warning_rows) > 0 && (
                  <>
                    (+
                    <span className="font-score font-semibold text-borderline">
                      {Number(preview.warning_rows)}
                    </span>{" "}
                    with warnings){" "}
                  </>
                )}
                R&amp;D activities and run the IRC §41 classification engine on
                each row. This action cannot be undone.
              </p>
              {Number(preview.invalid_rows) > 0 && (
                <div className="mt-3 flex items-center gap-2 rounded-md bg-borderline/10 border border-borderline/30 px-3 py-2">
                  <AlertTriangle className="w-4 h-4 text-borderline shrink-0" />
                  <p className="text-xs text-borderline">
                    {Number(preview.invalid_rows)} invalid rows will be skipped.
                  </p>
                </div>
              )}
              <div className="mt-5 flex gap-3 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  data-ocid="csv_import.cancel_button"
                  onClick={() => setConfirmOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  data-ocid="csv_import.confirm_button"
                  onClick={handleConfirm}
                  disabled={confirmMutation.isPending}
                  className="gap-2"
                >
                  {confirmMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : null}
                  {confirmMutation.isPending ? "Importing..." : "Yes, Import"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── Section 4: Import History ── */}
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-score text-xs uppercase tracking-widest text-muted-foreground">
            Import History
          </h2>

          {historyLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-10 rounded bg-secondary/40 animate-pulse"
                />
              ))}
            </div>
          ) : history.length === 0 ? (
            <div
              data-ocid="csv_import.history.empty_state"
              className="flex flex-col items-center gap-2 py-10 text-center"
            >
              <FileText className="w-8 h-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">No imports yet.</p>
              <p className="text-xs text-muted-foreground/60">
                Upload a CSV file above to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-secondary/40">
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Date
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      File Name
                    </th>
                    <th className="px-3 py-2 text-right font-score text-muted-foreground">
                      Total
                    </th>
                    <th className="px-3 py-2 text-right font-score text-muted-foreground">
                      Success
                    </th>
                    <th className="px-3 py-2 text-right font-score text-muted-foreground">
                      Errors
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Status
                    </th>
                    <th className="px-3 py-2 text-left font-score text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item, idx) => (
                    <tr
                      key={item.id}
                      data-ocid={`csv_import.history.item.${idx + 1}`}
                      className="border-b border-border last:border-0 hover:bg-secondary/20"
                    >
                      <td className="px-3 py-2">
                        <SovereignTimestamp
                          timestamp={item.imported_at}
                          label=""
                        />
                      </td>
                      <td className="px-3 py-2 font-medium text-foreground max-w-xs truncate">
                        {item.file_name}
                      </td>
                      <td className="px-3 py-2 text-right font-score">
                        {Number(item.row_count)}
                      </td>
                      <td className="px-3 py-2 text-right font-score text-eligible">
                        {Number(item.success_count)}
                      </td>
                      <td className="px-3 py-2 text-right font-score text-ineligible">
                        {Number(item.error_count)}
                      </td>
                      <td className="px-3 py-2">
                        <StatusPill
                          status={item.import_status}
                          label={importStatusLabel(item.import_status)}
                        />
                      </td>
                      <td className="px-3 py-2">
                        {(item.import_status === CSVImportStatus.partial ||
                          item.import_status === CSVImportStatus.error) && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            data-ocid={`csv_import.history.export_errors_button.${idx + 1}`}
                            onClick={() => handleExportErrors(item.id)}
                            disabled={exportMutation.isPending}
                            className="h-6 px-2 text-xs gap-1"
                          >
                            <Download className="w-3 h-3" />
                            Export Errors
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
