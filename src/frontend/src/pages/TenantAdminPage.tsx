import { Layout } from "@/components/Layout";
import { SovereignTimestamp } from "@/components/SovereignTimestamp";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, useProfile } from "@/hooks/use-auth";
import { useBackend } from "@/hooks/use-backend";
import type { ColorPalette, Tenant } from "@/types";
import { Role } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Building2, Edit, Info, Plus } from "lucide-react";
import { useState } from "react";

interface CreateForm {
  name: string;
  contactEmail: string;
  plan: string;
  seats: string;
}

interface EditThemeForm {
  tenantId: string;
  primary: string;
  eligible: string;
  borderline: string;
  ineligible: string;
  logoUrl: string;
}

export function TenantAdminPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { data: profile } = useProfile();
  const { actor, isFetching } = useBackend();
  const queryClient = useQueryClient();

  const isAdmin = profile?.role === Role.admin;

  // Redirect non-admins
  if (isAuthenticated && profile && !isAdmin) {
    navigate({ to: "/dashboard" });
  }

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [createForm, setCreateForm] = useState<CreateForm>({
    name: "",
    contactEmail: "",
    plan: "free",
    seats: "5",
  });
  const [editForm, setEditForm] = useState<EditThemeForm>({
    tenantId: "",
    primary: "#6366f1",
    eligible: "#22c55e",
    borderline: "#f59e0b",
    ineligible: "#ef4444",
    logoUrl: "",
  });

  const { data: tenants = [], isLoading } = useQuery<Tenant[]>({
    queryKey: ["admin-tenants"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.admin_list_tenants();
    },
    enabled: !!actor && !isFetching && isAdmin,
  });

  const createMutation = useMutation({
    mutationFn: async (form: CreateForm) => {
      if (!actor) throw new Error("No actor");
      return actor.admin_create_tenant(
        form.name,
        form.contactEmail || null,
        form.plan,
        BigInt(Number.parseInt(form.seats, 10) || 5),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-tenants"] });
      setShowCreateModal(false);
      setCreateForm({ name: "", contactEmail: "", plan: "free", seats: "5" });
    },
  });

  const updateThemeMutation = useMutation({
    mutationFn: async (form: EditThemeForm) => {
      if (!actor) throw new Error("No actor");
      const palette: ColorPalette = {
        primary: form.primary,
        eligible: form.eligible,
        borderline: form.borderline,
        ineligible: form.ineligible,
      };
      return actor.admin_update_tenant_theme(
        form.tenantId,
        palette,
        form.logoUrl || null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-tenants"] });
      setShowEditModal(false);
    },
  });

  function openEditModal(tenant: Tenant) {
    setEditForm({
      tenantId: tenant.id,
      primary: tenant.color_palette.primary,
      eligible: tenant.color_palette.eligible,
      borderline: tenant.color_palette.borderline,
      ineligible: tenant.color_palette.ineligible,
      logoUrl: tenant.logo_url ?? "",
    });
    setShowEditModal(true);
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!createForm.name.trim()) return;
    createMutation.mutate(createForm);
  }

  function handleEditTheme(e: React.FormEvent) {
    e.preventDefault();
    updateThemeMutation.mutate(editForm);
  }

  return (
    <Layout>
      <div
        className="p-6 max-w-5xl mx-auto space-y-6"
        data-ocid="tenant_admin.page"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-score font-bold text-foreground tracking-tight">
              Tenant Management
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage multi-tenant workspaces, branding, and billing
              configuration.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="gap-2 shrink-0"
            data-ocid="tenant_admin.create_button"
          >
            <Plus className="w-4 h-4" />
            Create Tenant
          </Button>
        </div>

        {/* Info panel */}
        <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/8 px-4 py-3">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            Custom domain routing requires manual DNS configuration. Contact
            your infrastructure team to map tenant subdomains.
          </p>
        </div>

        {/* Tenants table */}
        <Card
          className="bg-card border-border"
          data-ocid="tenant_admin.tenants_table"
        >
          <CardContent className="p-0">
            {isLoading ? (
              <div className="divide-y divide-border">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-4 px-4 py-3">
                    <div className="h-4 w-40 rounded bg-secondary/60 animate-pulse" />
                    <div className="h-4 w-24 rounded bg-secondary/40 animate-pulse" />
                    <div className="h-4 w-20 rounded bg-secondary/40 animate-pulse" />
                  </div>
                ))}
              </div>
            ) : tenants.length === 0 ? (
              <div
                className="flex flex-col items-center gap-3 py-12 text-center"
                data-ocid="tenant_admin.empty_state"
              >
                <Building2 className="w-8 h-8 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">
                  No tenants configured.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCreateModal(true)}
                  data-ocid="tenant_admin.empty_create_button"
                >
                  Create your first tenant
                </Button>
              </div>
            ) : (
              <div>
                {/* Table header */}
                <div className="flex items-center gap-4 border-b border-border px-4 py-2">
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground flex-1">
                    Name
                  </span>
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground w-32">
                    Domain
                  </span>
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground w-24">
                    Plan
                  </span>
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground w-16">
                    Seats
                  </span>
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground w-40">
                    Created
                  </span>
                  <span className="font-score text-xs uppercase tracking-widest text-muted-foreground w-24">
                    Actions
                  </span>
                </div>
                <div className="divide-y divide-border">
                  {tenants.map((tenant, i) => (
                    <div
                      key={tenant.id}
                      className="flex items-center gap-4 px-4 py-3"
                      data-ocid={`tenant_admin.tenant.${i + 1}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground font-medium truncate">
                          {tenant.name}
                        </p>
                        {tenant.contact_email && (
                          <p className="text-xs text-muted-foreground truncate">
                            {tenant.contact_email}
                          </p>
                        )}
                      </div>
                      <span className="font-score text-xs text-muted-foreground w-32 truncate">
                        {tenant.domain ?? "—"}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-score text-xs text-primary w-24">
                        {tenant.billing_metadata.plan}
                      </span>
                      <span className="font-score text-xs tabular-nums text-foreground w-16">
                        {Number(tenant.billing_metadata.seats)}
                      </span>
                      <SovereignTimestamp
                        timestamp={BigInt(tenant.created_at)}
                        label=""
                        className="w-40 shrink-0"
                      />
                      <div className="w-24 shrink-0">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => openEditModal(tenant)}
                          className="gap-1.5 text-xs"
                          data-ocid={`tenant_admin.edit_theme_button.${i + 1}`}
                        >
                          <Edit className="w-3 h-3" />
                          Theme
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Create modal */}
        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <DialogContent
            className="bg-card border-border"
            data-ocid="tenant_admin.create_dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-score">Create Tenant</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="tenant-name"
                  className="text-xs text-muted-foreground uppercase tracking-widest font-score"
                >
                  Name <span className="text-[#ef4444]">*</span>
                </Label>
                <Input
                  id="tenant-name"
                  value={createForm.name}
                  onChange={(e) =>
                    setCreateForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Acme Tax Advisors"
                  required
                  data-ocid="tenant_admin.name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="tenant-email"
                  className="text-xs text-muted-foreground uppercase tracking-widest font-score"
                >
                  Contact Email
                </Label>
                <Input
                  id="tenant-email"
                  type="email"
                  value={createForm.contactEmail}
                  onChange={(e) =>
                    setCreateForm((p) => ({
                      ...p,
                      contactEmail: e.target.value,
                    }))
                  }
                  placeholder="admin@acmetax.com"
                  data-ocid="tenant_admin.contact_email_input"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="tenant-plan"
                    className="text-xs text-muted-foreground uppercase tracking-widest font-score"
                  >
                    Plan
                  </Label>
                  <select
                    id="tenant-plan"
                    value={createForm.plan}
                    onChange={(e) =>
                      setCreateForm((p) => ({ ...p, plan: e.target.value }))
                    }
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                    data-ocid="tenant_admin.plan_select"
                  >
                    <option value="free">Free</option>
                    <option value="starter">Starter</option>
                    <option value="professional">Professional</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="tenant-seats"
                    className="text-xs text-muted-foreground uppercase tracking-widest font-score"
                  >
                    Seats
                  </Label>
                  <Input
                    id="tenant-seats"
                    type="number"
                    min={1}
                    max={9999}
                    value={createForm.seats}
                    onChange={(e) =>
                      setCreateForm((p) => ({ ...p, seats: e.target.value }))
                    }
                    data-ocid="tenant_admin.seats_input"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  data-ocid="tenant_admin.create_cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || !createForm.name.trim()}
                  data-ocid="tenant_admin.create_submit_button"
                >
                  {createMutation.isPending ? "Creating..." : "Create"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Theme modal */}
        <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
          <DialogContent
            className="bg-card border-border"
            data-ocid="tenant_admin.edit_theme_dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-score">
                Edit Tenant Theme
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleEditTheme} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {(
                  [
                    { key: "primary", label: "Primary" },
                    { key: "eligible", label: "Eligible" },
                    { key: "borderline", label: "Borderline" },
                    { key: "ineligible", label: "Ineligible" },
                  ] as { key: keyof EditThemeForm; label: string }[]
                ).map(({ key, label }) => (
                  <div key={key} className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground uppercase tracking-widest font-score">
                      {label}
                    </Label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={editForm[key] as string}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, [key]: e.target.value }))
                        }
                        className="w-9 h-9 rounded-md border border-border cursor-pointer"
                        aria-label={`${label} color`}
                        data-ocid={`tenant_admin.edit_color_${key}`}
                      />
                      <Input
                        value={editForm[key] as string}
                        onChange={(e) =>
                          setEditForm((p) => ({ ...p, [key]: e.target.value }))
                        }
                        className="font-score text-xs"
                        placeholder="#6366f1"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="logo-url"
                  className="text-xs text-muted-foreground uppercase tracking-widest font-score"
                >
                  Logo URL
                </Label>
                <Input
                  id="logo-url"
                  value={editForm.logoUrl}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, logoUrl: e.target.value }))
                  }
                  placeholder="https://example.com/logo.png"
                  data-ocid="tenant_admin.logo_url_input"
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowEditModal(false)}
                  data-ocid="tenant_admin.edit_cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateThemeMutation.isPending}
                  data-ocid="tenant_admin.edit_save_button"
                >
                  {updateThemeMutation.isPending ? "Saving..." : "Save Theme"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
