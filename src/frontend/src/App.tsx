import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import type React from "react";
import { Suspense, lazy } from "react";
import { ActivityDetailPage } from "./pages/ActivityDetailPage";
import { AdminActivitiesPage } from "./pages/AdminActivitiesPage";
import { AdminActivityDetailPage } from "./pages/AdminActivityDetailPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { AdminEnrollmentsPage } from "./pages/AdminEnrollmentsPage";
import { AdminReportsPage } from "./pages/AdminReportsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ExperimentsPage } from "./pages/ExperimentsPage";
import { LogActivityPage } from "./pages/LogActivityPage";
import { LoginPage } from "./pages/LoginPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { RetroCaptureePage } from "./pages/RetroCaptureePage";

// Lazy-loaded v2.0 pages
const CSVImportPage = lazy(() =>
  import("./pages/CSVImportPage").then((m) => ({ default: m.CSVImportPage })),
);
const Form6765Page = lazy(() =>
  import("./pages/Form6765Page").then((m) => ({ default: m.Form6765Page })),
);
const TenantAdminPage = lazy(() =>
  import("./pages/TenantAdminPage").then((m) => ({
    default: m.TenantAdminPage,
  })),
);
// MCP-UI pages
const ActivityListPage = lazy(() =>
  import("./pages/mcp/ActivityListPage").then((m) => ({
    default: m.ActivityListPage,
  })),
);
const ActivityDetailPanelPage = lazy(() =>
  import("./pages/mcp/ActivityDetailPanelPage").then((m) => ({
    default: m.ActivityDetailPanelPage,
  })),
);
const IRSReasoningPage = lazy(() =>
  import("./pages/mcp/IRSReasoningPage").then((m) => ({
    default: m.IRSReasoningPage,
  })),
);
const NarrativePreviewPage = lazy(() =>
  import("./pages/mcp/NarrativePreviewPage").then((m) => ({
    default: m.NarrativePreviewPage,
  })),
);
const Form6765PreviewPage = lazy(() =>
  import("./pages/mcp/Form6765PreviewPage").then((m) => ({
    default: m.Form6765PreviewPage,
  })),
);
const PatternInsightGraphPage = lazy(() =>
  import("./pages/mcp/PatternInsightGraphPage").then((m) => ({
    default: m.PatternInsightGraphPage,
  })),
);
const RiskFlagListPage = lazy(() =>
  import("./pages/mcp/RiskFlagListPage").then((m) => ({
    default: m.RiskFlagListPage,
  })),
);
const MissingActivitySuggestionsPage = lazy(() =>
  import("./pages/mcp/MissingActivitySuggestionsPage").then((m) => ({
    default: m.MissingActivitySuggestionsPage,
  })),
);
const TenantThemeProviderPage = lazy(() =>
  import("./pages/mcp/TenantThemeProviderPage").then((m) => ({
    default: m.TenantThemeProviderPage,
  })),
);
const AgentCallConsolePage = lazy(() =>
  import("./pages/mcp/AgentCallConsolePage").then((m) => ({
    default: m.AgentCallConsolePage,
  })),
);
const XRBridgePanelPage = lazy(() =>
  import("./pages/mcp/XRBridgePanelPage").then((m) => ({
    default: m.XRBridgePanelPage,
  })),
);

function LazyPage({
  component: Comp,
}: { component: React.LazyExoticComponent<() => React.ReactElement> }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
          Loading...
        </div>
      }
    >
      <Comp />
    </Suspense>
  );
}

const rootRoute = createRootRoute({
  component: Outlet,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const logActivityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/activities/new",
  component: LogActivityPage,
});

const activityDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/activities/$id",
  component: ActivityDetailPage,
});

const retroRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/retro",
  component: RetroCaptureePage,
});

const programsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/programs",
  component: ProgramsPage,
});

const experimentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/experiments",
  component: ExperimentsPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: ReportsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminDashboardPage,
});

const adminActivitiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/activities",
  component: AdminActivitiesPage,
});

const adminActivityDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/activities/$id",
  component: AdminActivityDetailPage,
});

const adminEnrollmentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/enrollments",
  component: AdminEnrollmentsPage,
});

const adminReportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/reports",
  component: AdminReportsPage,
});

// ─── v2.0 routes ──────────────────────────────────────────────────────────────
const csvImportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/csv-import",
  component: () => <LazyPage component={CSVImportPage} />,
});

const form6765Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/form-6765",
  component: () => <LazyPage component={Form6765Page} />,
});

const adminTenantsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/tenants",
  component: () => <LazyPage component={TenantAdminPage} />,
});

// MCP-UI routes
const mcpActivitiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/activities",
  component: () => <LazyPage component={ActivityListPage} />,
});

const mcpActivityDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/activity/$id",
  component: () => <LazyPage component={ActivityDetailPanelPage} />,
});

const mcpIrsReasoningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/irs-reasoning",
  component: () => <LazyPage component={IRSReasoningPage} />,
});

const mcpNarrativeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/narrative",
  component: () => <LazyPage component={NarrativePreviewPage} />,
});

const mcpForm6765Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/form-6765",
  component: () => <LazyPage component={Form6765PreviewPage} />,
});

const mcpPatternsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/patterns",
  component: () => <LazyPage component={PatternInsightGraphPage} />,
});

const mcpRiskFlagsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/risk-flags",
  component: () => <LazyPage component={RiskFlagListPage} />,
});

const mcpMissingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/missing",
  component: () => <LazyPage component={MissingActivitySuggestionsPage} />,
});

const mcpTenantRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/tenant",
  component: () => <LazyPage component={TenantThemeProviderPage} />,
});

const mcpAgentConsoleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/agent-console",
  component: () => <LazyPage component={AgentCallConsolePage} />,
});

const mcpXrBridgeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mcp/xr-bridge",
  component: () => <LazyPage component={XRBridgePanelPage} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  logActivityRoute,
  activityDetailRoute,
  retroRoute,
  programsRoute,
  experimentsRoute,
  reportsRoute,
  adminRoute,
  adminActivitiesRoute,
  adminActivityDetailRoute,
  adminEnrollmentsRoute,
  adminReportsRoute,
  // v2.0
  csvImportRoute,
  form6765Route,
  adminTenantsRoute,
  mcpActivitiesRoute,
  mcpActivityDetailRoute,
  mcpIrsReasoningRoute,
  mcpNarrativeRoute,
  mcpForm6765Route,
  mcpPatternsRoute,
  mcpRiskFlagsRoute,
  mcpMissingRoute,
  mcpTenantRoute,
  mcpAgentConsoleRoute,
  mcpXrBridgeRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
