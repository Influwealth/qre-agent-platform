import { u as useBackend, a as useQueryClient, b as useMutation, c as useQuery, C as CSVRowStatus, d as CSVImportStatus, r as reactExports, j as jsxRuntimeExports, L as Layout, e as cn, F as FileText, X, B as Button, D as Download, f as LoaderCircle, g as ChevronLeft, h as ChevronRight, i as CircleCheck, T as TriangleAlert, S as SovereignTimestamp } from "./index-Lg3DXElI.js";
import { U as Upload } from "./upload-BLMXWr5S.js";
function useCSVImportHistory() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["csv-imports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.list_my_csv_imports();
    },
    enabled: !!actor && !isFetching
  });
}
function usePreviewCSVImport() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ fileName, rawCsv, mapping }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.preview_csv_import(fileName, rawCsv, mapping);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["csv-imports"] })
  });
}
function useConfirmCSVImport() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ importId, programId }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.confirm_csv_import(importId, programId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["csv-imports"] });
      qc.invalidateQueries({ queryKey: ["activities"] });
    }
  });
}
function useExportImportErrors() {
  const { actor } = useBackend();
  return useMutation({
    mutationFn: async (importId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.export_import_errors(importId);
    }
  });
}
function rowStatusLabel(status) {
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
function importStatusLabel(status) {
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
function downloadCSV(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
const SAMPLE_CSV = `description,hours,date,project,wages,supplies,contractors,tags,program_id
"Developed novel machine learning algorithm to improve inference latency by 40% — investigated multiple architecture approaches under uncertainty",20,2025-01-15,"AI Inference Engine",3000,500,,"ml,algorithm",
"Designed and prototyped distributed canister architecture for ICP deployment — experimented with multiple consensus strategies",35,2025-02-10,"ICP Platform R&D",5250,0,1200,"architecture,blockchain",
"Researched cryptographic proof systems for zero-knowledge validation — explored novel theorem proving approaches with uncertain outcomes",12,2025-03-01,"ZK Research",1800,0,0,"security,algorithm",`;
const EXPECTED_COLUMNS = [
  { key: "description", label: "Description", required: true },
  { key: "hours", label: "Hours", required: true },
  { key: "date", label: "Date", required: false },
  { key: "project", label: "Project", required: false },
  { key: "wages", label: "Wages ($)", required: false },
  { key: "supplies", label: "Supplies ($)", required: false },
  { key: "contractors", label: "Contractors ($)", required: false },
  { key: "tags", label: "Tags", required: false },
  { key: "program_id", label: "Program ID", required: false }
];
const PAGE_SIZE = 25;
function parseCSVHeaders(raw) {
  const firstLine = raw.split("\n")[0] ?? "";
  return firstLine.split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
}
function StatusPill({
  status,
  label
}) {
  let cls = "bg-muted text-muted-foreground border-border";
  if (status === CSVRowStatus.valid || status === CSVImportStatus.completed) {
    cls = "bg-eligible text-eligible border-eligible";
  } else if (status === CSVRowStatus.warning || status === CSVImportStatus.partial) {
    cls = "bg-borderline text-borderline border-borderline";
  } else if (status === CSVRowStatus.invalid || status === CSVImportStatus.error) {
    cls = "bg-ineligible text-ineligible border-ineligible";
  } else if (status === CSVImportStatus.processing) {
    cls = "bg-primary/20 text-primary border-primary/40";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-score font-medium tracking-wide",
        cls
      ),
      children: label
    }
  );
}
function CSVImportPage() {
  const fileInputRef = reactExports.useRef(null);
  const [dragging, setDragging] = reactExports.useState(false);
  const [file, setFile] = reactExports.useState(null);
  const [rawCsv, setRawCsv] = reactExports.useState("");
  const [headers, setHeaders] = reactExports.useState([]);
  const [mapping, setMapping] = reactExports.useState({});
  const [preview, setPreview] = reactExports.useState(null);
  const [previewPage, setPreviewPage] = reactExports.useState(0);
  const [confirmOpen, setConfirmOpen] = reactExports.useState(false);
  const previewMutation = usePreviewCSVImport();
  const confirmMutation = useConfirmCSVImport();
  const exportMutation = useExportImportErrors();
  const { data: history = [], isLoading: historyLoading } = useCSVImportHistory();
  const handleFile = reactExports.useCallback((f) => {
    setFile(f);
    setPreview(null);
    setPreviewPage(0);
    const reader = new FileReader();
    reader.onload = (e) => {
      var _a;
      const text = ((_a = e.target) == null ? void 0 : _a.result) ?? "";
      setRawCsv(text);
      const hdrs = parseCSVHeaders(text);
      setHeaders(hdrs);
      const autoMap = {};
      for (const col of EXPECTED_COLUMNS) {
        const match = hdrs.find(
          (h) => h.toLowerCase() === col.key.toLowerCase()
        );
        if (match) autoMap[col.key] = match;
      }
      setMapping(autoMap);
    };
    reader.readAsText(f);
  }, []);
  const onDropzone = reactExports.useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped == null ? void 0 : dropped.name.endsWith(".csv")) handleFile(dropped);
    },
    [handleFile]
  );
  const handlePreview = async () => {
    if (!file || !rawCsv) return;
    const m = mapping;
    if (!m.description || !m.hours) return;
    const result = await previewMutation.mutateAsync({
      fileName: file.name,
      rawCsv,
      mapping: m
    });
    setPreview(result);
    setPreviewPage(0);
  };
  const handleConfirm = async () => {
    if (!preview) return;
    await confirmMutation.mutateAsync({
      importId: preview.import_id,
      programId: mapping.program_id ?? null
    });
    setConfirmOpen(false);
    setFile(null);
    setRawCsv("");
    setPreview(null);
    setMapping({});
    setHeaders([]);
  };
  const handleExportErrors = async (importId) => {
    const csv = await exportMutation.mutateAsync(importId);
    downloadCSV(`import-errors-${importId}.csv`, csv);
  };
  const pagedRows = preview ? preview.rows.slice(previewPage * PAGE_SIZE, (previewPage + 1) * PAGE_SIZE) : [];
  const totalPages = preview ? Math.ceil(preview.rows.length / PAGE_SIZE) : 0;
  const mappingIsValid = !!mapping.description && !!mapping.hours;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-score text-2xl font-bold text-foreground", children: "Batch R&D Activity Import" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Upload a CSV file to bulk-import R&D activities. Each row is classified automatically using the IRC §41 engine." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "1 — Upload CSV" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "csv_import.dropzone",
          onDragOver: (e) => {
            e.preventDefault();
            setDragging(true);
          },
          onDragLeave: () => setDragging(false),
          onDrop: onDropzone,
          onClick: () => {
            var _a;
            return (_a = fileInputRef.current) == null ? void 0 : _a.click();
          },
          className: cn(
            "w-full flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 cursor-pointer transition-smooth",
            dragging ? "border-primary bg-primary/5" : "border-indigo-500/40 hover:border-primary hover:bg-primary/5"
          ),
          "aria-label": "CSV file upload dropzone",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-8 h-8 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Drag & drop a CSV file here" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "or click to browse files" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: ".csv",
                className: "hidden",
                onChange: (e) => {
                  var _a;
                  const f = (_a = e.target.files) == null ? void 0 : _a[0];
                  if (f) handleFile(f);
                }
              }
            )
          ]
        }
      ),
      file && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md bg-secondary/40 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: file.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "(",
            (file.size / 1024).toFixed(1),
            " KB)"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.stopPropagation();
              setFile(null);
              setRawCsv("");
              setPreview(null);
              setHeaders([]);
              setMapping({});
            },
            className: "text-muted-foreground hover:text-foreground transition-smooth",
            "aria-label": "Remove file",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-secondary/30 px-4 py-3 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-foreground", children: "Required columns:" }),
        " ",
        "description, hours ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-60", children: "·" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-foreground", children: "Optional:" }),
        " date, project, wages, supplies, contractors, tags, program_id"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          "data-ocid": "csv_import.download_sample_button",
          onClick: () => downloadCSV("sample-qre-import.csv", SAMPLE_CSV),
          className: "gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
            "Download Sample CSV"
          ]
        }
      )
    ] }),
    file && headers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "2 — Map Columns" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Match your CSV columns to the expected fields." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: EXPECTED_COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            htmlFor: `map-${col.key}`,
            className: "text-xs font-score text-muted-foreground",
            children: [
              col.label,
              col.required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-ineligible ml-0.5", children: "*" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            id: `map-${col.key}`,
            "data-ocid": `csv_import.mapping_${col.key}_select`,
            value: mapping[col.key] ?? "",
            onChange: (e) => setMapping((prev) => ({
              ...prev,
              [col.key]: e.target.value || void 0
            })),
            className: "w-full rounded-md border border-input bg-background px-3 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Not mapped --" }),
              headers.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: h, children: h }, h))
            ]
          }
        )
      ] }, col.key)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "csv_import.preview_button",
            onClick: handlePreview,
            disabled: !mappingIsValid || previewMutation.isPending,
            className: "gap-2",
            children: [
              previewMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : null,
              previewMutation.isPending ? "Analyzing..." : "Preview Import"
            ]
          }
        ),
        !mappingIsValid && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-ineligible", children: "Description and Hours are required." })
      ] })
    ] }),
    preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "3 — Review & Confirm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md bg-secondary/40 px-3 py-1.5 text-xs font-score", children: [
          "Total:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: Number(preview.total_rows) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md px-3 py-1.5 text-xs font-score bg-eligible/10 text-eligible border border-eligible/30", children: [
          "Valid:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: Number(preview.valid_rows) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md px-3 py-1.5 text-xs font-score bg-borderline/10 text-borderline border border-borderline/30", children: [
          "Warnings:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: Number(preview.warning_rows) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md px-3 py-1.5 text-xs font-score bg-ineligible/10 text-ineligible border border-ineligible/30", children: [
          "Errors:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: Number(preview.invalid_rows) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-eligible" }),
          " Valid"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-borderline" }),
          " Warning"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-ineligible" }),
          " Invalid"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-secondary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground w-10", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground w-24", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-score text-muted-foreground w-16", children: "Hours" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Reasons" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pagedRows.map((row, idx) => {
          const globalIdx = previewPage * PAGE_SIZE + idx;
          const parts = row.raw_data.split(",");
          const desc = (parts[0] ?? "").replace(/^"|"$/g, "").substring(0, 60);
          const hrs = parts[1] ?? "";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `csv_import.preview_row.${globalIdx + 1}`,
              className: "border-b border-border last:border-0 hover:bg-secondary/20",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-score text-muted-foreground", children: Number(row.row_number) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusPill,
                  {
                    status: row.status,
                    label: rowStatusLabel(row.status)
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 text-foreground max-w-xs truncate", children: [
                  desc,
                  desc.length === 60 ? "…" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-score text-foreground", children: hrs }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: row.reasons.join(" · ") })
              ]
            },
            `${globalIdx}`
          );
        }) })
      ] }) }),
      totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Page ",
          previewPage + 1,
          " of ",
          totalPages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              "data-ocid": "csv_import.pagination_prev",
              onClick: () => setPreviewPage((p) => Math.max(0, p - 1)),
              disabled: previewPage === 0,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              "data-ocid": "csv_import.pagination_next",
              onClick: () => setPreviewPage((p) => Math.min(totalPages - 1, p + 1)),
              disabled: previewPage === totalPages - 1,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        Number(preview.invalid_rows) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            "data-ocid": "csv_import.export_errors_button",
            onClick: () => handleExportErrors(preview.import_id),
            disabled: exportMutation.isPending,
            className: "gap-2",
            children: [
              exportMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
              "Export Error Report"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            "data-ocid": "csv_import.confirm_import_button",
            onClick: () => setConfirmOpen(true),
            disabled: Number(preview.valid_rows) === 0,
            className: "gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
              "Confirm Import (",
              Number(preview.valid_rows),
              " activities)"
            ]
          }
        )
      ] })
    ] }),
    confirmOpen && preview && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "csv_import.dialog",
        className: "w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-xl mx-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-score text-base font-semibold text-foreground", children: "Confirm Import" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-sm text-muted-foreground", children: [
            "This will create",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score font-semibold text-primary", children: Number(preview.valid_rows) }),
            " ",
            Number(preview.warning_rows) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "(+",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score font-semibold text-borderline", children: Number(preview.warning_rows) }),
              " ",
              "with warnings)",
              " "
            ] }),
            "R&D activities and run the IRC §41 classification engine on each row. This action cannot be undone."
          ] }),
          Number(preview.invalid_rows) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 rounded-md bg-borderline/10 border border-borderline/30 px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-borderline shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-borderline", children: [
              Number(preview.invalid_rows),
              " invalid rows will be skipped."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex gap-3 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                "data-ocid": "csv_import.cancel_button",
                onClick: () => setConfirmOpen(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                "data-ocid": "csv_import.confirm_button",
                onClick: handleConfirm,
                disabled: confirmMutation.isPending,
                className: "gap-2",
                children: [
                  confirmMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : null,
                  confirmMutation.isPending ? "Importing..." : "Yes, Import"
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground", children: "Import History" }),
      historyLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-10 rounded bg-secondary/40 animate-pulse"
        },
        i
      )) }) : history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "csv_import.history.empty_state",
          className: "flex flex-col items-center gap-2 py-10 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No imports yet." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60", children: "Upload a CSV file above to get started." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-lg border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-secondary/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "File Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-score text-muted-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-score text-muted-foreground", children: "Success" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-right font-score text-muted-foreground", children: "Errors" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-score text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: history.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `csv_import.history.item.${idx + 1}`,
            className: "border-b border-border last:border-0 hover:bg-secondary/20",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SovereignTimestamp,
                {
                  timestamp: item.imported_at,
                  label: ""
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium text-foreground max-w-xs truncate", children: item.file_name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-score", children: Number(item.row_count) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-score text-eligible", children: Number(item.success_count) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-score text-ineligible", children: Number(item.error_count) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusPill,
                {
                  status: item.import_status,
                  label: importStatusLabel(item.import_status)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: (item.import_status === CSVImportStatus.partial || item.import_status === CSVImportStatus.error) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  "data-ocid": `csv_import.history.export_errors_button.${idx + 1}`,
                  onClick: () => handleExportErrors(item.id),
                  disabled: exportMutation.isPending,
                  className: "h-6 px-2 text-xs gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                    "Export Errors"
                  ]
                }
              ) })
            ]
          },
          item.id
        )) })
      ] }) })
    ] })
  ] }) });
}
export {
  CSVImportPage
};
