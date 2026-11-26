import { Layout } from "@/components/Layout";
import { SovereignTimestamp } from "@/components/SovereignTimestamp";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useState } from "react";
// JSON contract: {} -> { sessions: XRSession[], dataScope: string[], sceneGraph: object, apiSurface: object }

interface XRMockSession {
  id: string;
  device: string;
  principal: string;
  started: bigint;
  heartbeat: bigint;
  scope: string[];
  status: "active" | "idle";
}

const MOCK_SESSIONS: XRMockSession[] = [
  {
    id: "xr_001",
    device: "Quest 3",
    principal: "2vxsx...",
    started: BigInt(Date.now() - 180000) * BigInt(1_000_000),
    heartbeat: BigInt(Date.now() - 10000) * BigInt(1_000_000),
    scope: ["activities", "timeline", "forms"],
    status: "active",
  },
  {
    id: "xr_002",
    device: "WebXR Browser",
    principal: "3abc...",
    started: BigInt(Date.now() - 600000) * BigInt(1_000_000),
    heartbeat: BigInt(Date.now() - 120000) * BigInt(1_000_000),
    scope: ["activities"],
    status: "idle",
  },
];

const DATA_SCOPES = [
  { id: "activities", label: "Activities" },
  { id: "timeline", label: "Timeline Data" },
  { id: "risk_heatmaps", label: "Risk Heatmaps" },
  { id: "forms", label: "Form 6765 + Narrative" },
];

const XR_API_SURFACE = {
  endpoints: [
    {
      path: "/xr/activities",
      method: "GET",
      description: "List all activities with eligibility and risk data",
      returns: "Array<RDActivity>",
    },
    {
      path: "/xr/timeline",
      method: "GET",
      description: "Activity timeline grouped by month for 3D rendering",
      returns: "Array<TimelineMonth>",
    },
    {
      path: "/xr/risk-heatmap",
      method: "GET",
      description: "Risk scores per activity mapped to spatial coordinates",
      returns: "Array<RiskPoint>",
    },
    {
      path: "/xr/form-6765",
      method: "GET",
      description: "Form 6765 fields and narrative for floating panel",
      returns: "Form6765Data",
    },
  ],
};

export function XRBridgePanelPage() {
  const [enabledScopes, setEnabledScopes] = useState<Set<string>>(
    new Set(["activities", "timeline", "risk_heatmaps", "forms"]),
  );

  function toggleScope(id: string) {
    setEnabledScopes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleConnect() {
    alert("XR runtime not configured");
  }

  return (
    <Layout>
      <div
        className="p-6 max-w-4xl mx-auto space-y-6"
        data-ocid="xr_bridge.page"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h1
              className="text-2xl font-score font-bold tracking-tight text-[#06b6d4]"
              style={{ color: "#06b6d4" }}
            >
              XR Bridge Panel
            </h1>
            <p className="text-sm text-muted-foreground">
              Control surface for XR session data exposure and device
              management.
            </p>
          </div>
          <Button
            type="button"
            onClick={handleConnect}
            className="gap-2 shrink-0 border-[#06b6d4]/20 bg-[#06b6d4]/10 text-[#06b6d4] hover:bg-[#06b6d4]/20 hover:text-[#06b6d4]"
            variant="outline"
            data-ocid="xr_bridge.connect_button"
          >
            <span>◎</span>
            Connect XR Device
          </Button>
        </div>

        {/* Connection banner */}
        <div
          className="flex items-center gap-3 rounded-lg border border-[#06b6d4]/30 bg-[#06b6d4]/[0.03] px-4 py-3"
          data-ocid="xr_bridge.connection_banner"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] shrink-0 animate-pulse" />
          <span className="font-score text-sm text-[#06b6d4]">
            XR Runtime: Not Connected
          </span>
          <span className="ml-auto text-xs text-muted-foreground">
            Unity WebGL + XR runtime required
          </span>
        </div>

        {/* Active sessions */}
        <Card
          className="bg-card border-border"
          data-ocid="xr_bridge.sessions_table"
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-score text-[#06b6d4]">
              <span>◈</span> Active Sessions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {MOCK_SESSIONS.map((session, i) => (
                <div
                  key={session.id}
                  className="flex flex-wrap items-center gap-4 px-4 py-3"
                  data-ocid={`xr_bridge.session.${i + 1}`}
                >
                  <div className="font-score text-sm text-foreground font-medium w-32 shrink-0">
                    {session.device}
                  </div>
                  <div className="font-score text-xs text-muted-foreground w-24 shrink-0 truncate">
                    {session.principal}
                  </div>
                  <SovereignTimestamp
                    timestamp={session.started}
                    label="Started"
                    className="shrink-0"
                  />
                  <SovereignTimestamp
                    timestamp={session.heartbeat}
                    label="Heartbeat"
                    className="shrink-0"
                  />
                  <div className="flex flex-wrap gap-1 flex-1">
                    {session.scope.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center rounded border border-[#06b6d4]/30 bg-[#06b6d4]/10 px-2 py-0.5 font-score text-xs text-[#06b6d4]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-score text-xs font-semibold shrink-0",
                      session.status === "active"
                        ? "border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]"
                        : "border-border bg-secondary/50 text-muted-foreground",
                    )}
                  >
                    ● {session.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Data exposure */}
        <Card
          className="bg-card border-border"
          data-ocid="xr_bridge.data_exposure_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-score text-foreground">
              Data Exposure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {DATA_SCOPES.map(({ id, label }) => (
                <label
                  key={id}
                  className="flex items-center gap-3 cursor-pointer rounded-md border border-border bg-secondary/30 px-3 py-2.5 hover:bg-secondary/50 transition-colors"
                  data-ocid={`xr_bridge.scope_toggle_${id}`}
                >
                  <input
                    type="checkbox"
                    checked={enabledScopes.has(id)}
                    onChange={() => toggleScope(id)}
                    className="w-4 h-4 rounded accent-[#06b6d4]"
                    aria-label={`Enable ${label} for XR`}
                  />
                  <span className="text-sm text-foreground">{label}</span>
                </label>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Scene graph */}
        <Card
          className="bg-card border-border"
          data-ocid="xr_bridge.scene_graph_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-score text-foreground">
              Scene Graph — Audit_Room
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1.5 font-mono text-xs text-muted-foreground">
              <p className="text-[#06b6d4]">◉ Scene: Audit_Room</p>
              <p className="pl-4">├── ActivityTimeline_3D</p>
              <p className="pl-4">│ ├── TimelineNode [month x activity]</p>
              <p className="pl-4">│ └── HoverCard [activity detail]</p>
              <p className="pl-4">├── RiskHeatmap_Surface</p>
              <p className="pl-4">│ └── HeatPoint [score → color → height]</p>
              <p className="pl-4">├── FloatingPanel_ActivityDetail</p>
              <p className="pl-4">│ ├── FourPartTest_Grid</p>
              <p className="pl-4">│ └── QuantumScore_Ring</p>
              <p className="pl-4">└── FloatingPanel_FormPreview</p>
              <p className="pl-8">└── Form6765_Fields</p>
            </div>
            <div className="mt-4 space-y-1.5">
              <p className="font-score text-xs uppercase tracking-widest text-muted-foreground">
                XR Devices
              </p>
              <div className="space-y-1">
                {[
                  { name: "Meta Quest 3", status: "disconnected" },
                  { name: "HoloLens 2", status: "disconnected" },
                  { name: "Apple Vision Pro", status: "disconnected" },
                  { name: "WebXR Browser", status: "idle" },
                ].map(({ name, status }) => (
                  <div key={name} className="flex items-center gap-2 text-xs">
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        status === "idle" ? "bg-[#f59e0b]" : "bg-border",
                      )}
                    />
                    <span className="text-foreground">{name}</span>
                    <span className="text-muted-foreground">{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API surface */}
        <Card
          className="bg-card border-border"
          data-ocid="xr_bridge.api_surface_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-score text-foreground">
              API Surface
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="rounded-lg bg-[#0a0a0f] border border-border p-4 font-mono text-xs text-foreground overflow-x-auto">
              {JSON.stringify(XR_API_SURFACE, null, 2)}
            </pre>
          </CardContent>
        </Card>

        {/* Cyan stub notice */}
        <div
          className="flex items-start gap-3 rounded-lg border border-[#06b6d4]/30 bg-[#06b6d4]/[0.03] px-4 py-3"
          data-ocid="xr_bridge.stub_notice"
        >
          <span className="mt-0.5 shrink-0 text-[#06b6d4]">◎</span>
          <p className="text-sm text-[#06b6d4]">
            Full XR sessions require Unity WebGL + XR runtime deployment. This
            panel provides the API surface and configuration interface for when
            the XR layer is ready.
          </p>
        </div>
      </div>
    </Layout>
  );
}
