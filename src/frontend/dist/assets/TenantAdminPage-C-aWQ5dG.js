import { m as createLucideIcon, n as useNavigate, o as useAuth, k as useProfile, u as useBackend, a as useQueryClient, R as Role, r as reactExports, c as useQuery, b as useMutation, j as jsxRuntimeExports, L as Layout, B as Button, P as Plus, p as Card, q as CardContent, s as Building2, S as SovereignTimestamp, t as Dialog, v as DialogContent, w as DialogHeader, x as DialogTitle, y as Label, I as Input, z as DialogFooter } from "./index-Lg3DXElI.js";
import { I as Info } from "./info-C8T7Gqmc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function TenantAdminPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { data: profile } = useProfile();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();
  const isAdmin = (profile == null ? void 0 : profile.role) === Role.admin;
  if (isAuthenticated && profile && !isAdmin) {
    navigate({ to: "/dashboard" });
  }
  const [showCreateModal, setShowCreateModal] = reactExports.useState(false);
  const [showEditModal, setShowEditModal] = reactExports.useState(false);
  const [createForm, setCreateForm] = reactExports.useState({
    name: "",
    contactEmail: "",
    plan: "free",
    seats: "5"
  });
  const [editForm, setEditForm] = reactExports.useState({
    tenantId: "",
    primary: "#6366f1",
    eligible: "#22c55e",
    borderline: "#f59e0b",
    ineligible: "#ef4444",
    logoUrl: ""
  });
  const { data: tenants = [], isLoading } = useQuery({
    queryKey: ["admin-tenants"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.admin_list_tenants();
    },
    enabled: !!actor && !isFetching && isAdmin
  });
  const createMutation = useMutation({
    mutationFn: async (form) => {
      if (!actor) throw new Error("No actor");
      return actor.admin_create_tenant(
        form.name,
        form.contactEmail || null,
        form.plan,
        BigInt(Number.parseInt(form.seats, 10) || 5)
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-tenants"] });
      setShowCreateModal(false);
      setCreateForm({ name: "", contactEmail: "", plan: "free", seats: "5" });
    }
  });
  const updateThemeMutation = useMutation({
    mutationFn: async (form) => {
      if (!actor) throw new Error("No actor");
      const palette = {
        primary: form.primary,
        eligible: form.eligible,
        borderline: form.borderline,
        ineligible: form.ineligible
      };
      return actor.admin_update_tenant_theme(
        form.tenantId,
        palette,
        form.logoUrl || null
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-tenants"] });
      setShowEditModal(false);
    }
  });
  function openEditModal(tenant) {
    setEditForm({
      tenantId: tenant.id,
      primary: tenant.color_palette.primary,
      eligible: tenant.color_palette.eligible,
      borderline: tenant.color_palette.borderline,
      ineligible: tenant.color_palette.ineligible,
      logoUrl: tenant.logo_url ?? ""
    });
    setShowEditModal(true);
  }
  function handleCreate(e) {
    e.preventDefault();
    if (!createForm.name.trim()) return;
    createMutation.mutate(createForm);
  }
  function handleEditTheme(e) {
    e.preventDefault();
    updateThemeMutation.mutate(editForm);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "tenant_admin.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-score font-bold text-foreground tracking-tight", children: "Tenant Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage multi-tenant workspaces, branding, and billing configuration." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => setShowCreateModal(true),
              className: "gap-2 shrink-0",
              "data-ocid": "tenant_admin.create_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Create Tenant"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/8 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "w-4 h-4 mt-0.5 shrink-0 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Custom domain routing requires manual DNS configuration. Contact your infrastructure team to map tenant subdomains." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_admin.tenants_table",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-40 rounded bg-secondary/60 animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-24 rounded bg-secondary/40 animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-20 rounded bg-secondary/40 animate-pulse" })
            ] }, i)) }) : tenants.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-3 py-12 text-center",
                "data-ocid": "tenant_admin.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-8 h-8 text-muted-foreground/50" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No tenants configured." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      onClick: () => setShowCreateModal(true),
                      "data-ocid": "tenant_admin.empty_create_button",
                      children: "Create your first tenant"
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 border-b border-border px-4 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground flex-1", children: "Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground w-32", children: "Domain" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground w-24", children: "Plan" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground w-16", children: "Seats" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground w-40", children: "Created" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs uppercase tracking-widest text-muted-foreground w-24", children: "Actions" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: tenants.map((tenant, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-4 px-4 py-3",
                  "data-ocid": `tenant_admin.tenant.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium truncate", children: tenant.name }),
                      tenant.contact_email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: tenant.contact_email })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs text-muted-foreground w-32 truncate", children: tenant.domain ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-score text-xs text-primary w-24", children: tenant.billing_metadata.plan }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-score text-xs tabular-nums text-foreground w-16", children: Number(tenant.billing_metadata.seats) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SovereignTimestamp,
                      {
                        timestamp: BigInt(tenant.created_at),
                        label: "",
                        className: "w-40 shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: () => openEditModal(tenant),
                        className: "gap-1.5 text-xs",
                        "data-ocid": `tenant_admin.edit_theme_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3 h-3" }),
                          "Theme"
                        ]
                      }
                    ) })
                  ]
                },
                tenant.id
              )) })
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showCreateModal, onOpenChange: setShowCreateModal, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_admin.create_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-score", children: "Create Tenant" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreate, className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "tenant-name",
                      className: "text-xs text-muted-foreground uppercase tracking-widest font-score",
                      children: [
                        "Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#ef4444]", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "tenant-name",
                      value: createForm.name,
                      onChange: (e) => setCreateForm((p) => ({ ...p, name: e.target.value })),
                      placeholder: "Acme Tax Advisors",
                      required: true,
                      "data-ocid": "tenant_admin.name_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "tenant-email",
                      className: "text-xs text-muted-foreground uppercase tracking-widest font-score",
                      children: "Contact Email"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "tenant-email",
                      type: "email",
                      value: createForm.contactEmail,
                      onChange: (e) => setCreateForm((p) => ({
                        ...p,
                        contactEmail: e.target.value
                      })),
                      placeholder: "admin@acmetax.com",
                      "data-ocid": "tenant_admin.contact_email_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "tenant-plan",
                        className: "text-xs text-muted-foreground uppercase tracking-widest font-score",
                        children: "Plan"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "select",
                      {
                        id: "tenant-plan",
                        value: createForm.plan,
                        onChange: (e) => setCreateForm((p) => ({ ...p, plan: e.target.value })),
                        className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring",
                        "data-ocid": "tenant_admin.plan_select",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "free", children: "Free" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "starter", children: "Starter" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "professional", children: "Professional" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "tenant-seats",
                        className: "text-xs text-muted-foreground uppercase tracking-widest font-score",
                        children: "Seats"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "tenant-seats",
                        type: "number",
                        min: 1,
                        max: 9999,
                        value: createForm.seats,
                        onChange: (e) => setCreateForm((p) => ({ ...p, seats: e.target.value })),
                        "data-ocid": "tenant_admin.seats_input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      onClick: () => setShowCreateModal(false),
                      "data-ocid": "tenant_admin.create_cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: createMutation.isPending || !createForm.name.trim(),
                      "data-ocid": "tenant_admin.create_submit_button",
                      children: createMutation.isPending ? "Creating..." : "Create"
                    }
                  )
                ] })
              ] })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showEditModal, onOpenChange: setShowEditModal, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-card border-border",
            "data-ocid": "tenant_admin.edit_theme_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-score", children: "Edit Tenant Theme" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleEditTheme, className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: [
                  { key: "primary", label: "Primary" },
                  { key: "eligible", label: "Eligible" },
                  { key: "borderline", label: "Borderline" },
                  { key: "ineligible", label: "Ineligible" }
                ].map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-widest font-score", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "color",
                        value: editForm[key],
                        onChange: (e) => setEditForm((p) => ({ ...p, [key]: e.target.value })),
                        className: "w-9 h-9 rounded-md border border-border cursor-pointer",
                        "aria-label": `${label} color`,
                        "data-ocid": `tenant_admin.edit_color_${key}`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: editForm[key],
                        onChange: (e) => setEditForm((p) => ({ ...p, [key]: e.target.value })),
                        className: "font-score text-xs",
                        placeholder: "#6366f1"
                      }
                    )
                  ] })
                ] }, key)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "logo-url",
                      className: "text-xs text-muted-foreground uppercase tracking-widest font-score",
                      children: "Logo URL"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "logo-url",
                      value: editForm.logoUrl,
                      onChange: (e) => setEditForm((p) => ({ ...p, logoUrl: e.target.value })),
                      placeholder: "https://example.com/logo.png",
                      "data-ocid": "tenant_admin.logo_url_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      onClick: () => setShowEditModal(false),
                      "data-ocid": "tenant_admin.edit_cancel_button",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: updateThemeMutation.isPending,
                      "data-ocid": "tenant_admin.edit_save_button",
                      children: updateThemeMutation.isPending ? "Saving..." : "Save Theme"
                    }
                  )
                ] })
              ] })
            ]
          }
        ) })
      ]
    }
  ) });
}
export {
  TenantAdminPage
};
