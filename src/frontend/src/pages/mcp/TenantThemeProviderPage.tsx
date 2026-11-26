import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Eye, Palette, Save, Upload } from "lucide-react";
import { useState } from "react";
// JSON contract: { tenantId?: string } -> { tenant: Tenant, theme: ColorPalette, logoUrl?: string }

interface ThemeColors {
  primary: string;
  eligible: string;
  borderline: string;
  ineligible: string;
}

const COLOR_LABELS: { key: keyof ThemeColors; label: string }[] = [
  { key: "primary", label: "Primary / Indigo" },
  { key: "eligible", label: "Eligible / Green" },
  { key: "borderline", label: "Borderline / Amber" },
  { key: "ineligible", label: "Ineligible / Red" },
];

export function TenantThemeProviderPage() {
  const [colors, setColors] = useState<ThemeColors>({
    primary: "#6366f1",
    eligible: "#22c55e",
    borderline: "#f59e0b",
    ineligible: "#ef4444",
  });
  const [logoFile, setLogoFile] = useState<string | null>(null);

  function handleColorChange(key: keyof ThemeColors, value: string) {
    setColors((prev) => ({ ...prev, [key]: value }));
  }

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setLogoFile(file.name);
  }

  function handleSave() {
    alert("Theme saved (demo mode)");
  }

  return (
    <Layout>
      <div
        className="p-6 max-w-3xl mx-auto space-y-6"
        data-ocid="tenant_theme.page"
      >
        {/* Page header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-score font-bold text-foreground tracking-tight">
            Tenant Theming
          </h1>
          <p className="text-sm text-muted-foreground">
            Configure brand colors and logo for your tenant workspace.
          </p>
        </div>

        {/* Amber stub notice */}
        <div className="flex items-start gap-3 rounded-lg border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-3">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-[#f59e0b]" />
          <p className="text-sm text-[#f59e0b]">
            Tenant theming requires multi-tenant configuration. This preview
            shows the theming interface.
          </p>
        </div>

        {/* Color configuration */}
        <Card
          className="bg-card border-border"
          data-ocid="tenant_theme.color_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-score">
              <Palette className="w-4 h-4 text-primary" />
              Color Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              {COLOR_LABELS.map(({ key, label }) => (
                <div
                  key={key}
                  className="flex flex-col gap-2"
                  data-ocid={`tenant_theme.color_${key}`}
                >
                  <Label className="text-xs text-muted-foreground uppercase tracking-widest font-score">
                    {label}
                  </Label>
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg border border-border overflow-hidden shadow-inner cursor-pointer shrink-0">
                      <input
                        type="color"
                        value={colors[key]}
                        onChange={(e) => handleColorChange(key, e.target.value)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        aria-label={`${label} color picker`}
                        data-ocid={`tenant_theme.color_picker_${key}`}
                      />
                      <div
                        className="w-full h-full rounded-lg"
                        style={{ backgroundColor: colors[key] }}
                      />
                    </div>
                    <span className="font-score text-sm tabular-nums text-foreground">
                      {colors[key].toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Logo upload */}
        <Card
          className="bg-card border-border"
          data-ocid="tenant_theme.logo_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-score">
              <Upload className="w-4 h-4 text-primary" />
              Logo Upload
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-secondary/30 px-6 py-8 text-center hover:border-primary/40 hover:bg-secondary/50 transition-colors"
              data-ocid="tenant_theme.logo_dropzone"
            >
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <Upload className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="text-sm text-foreground font-medium">
                  {logoFile ? logoFile : "Drop your logo here"}
                </p>
                <p className="text-xs text-muted-foreground">
                  SVG, PNG, or JPG recommended
                </p>
              </div>
              <Label
                htmlFor="logo-upload"
                className="cursor-pointer rounded-md border border-border bg-secondary px-3 py-1.5 text-xs text-foreground hover:bg-secondary/80 transition-colors"
                data-ocid="tenant_theme.logo_upload_button"
              >
                Browse files
              </Label>
              <input
                id="logo-upload"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleLogoChange}
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card
          className="bg-card border-border"
          data-ocid="tenant_theme.preview_card"
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-score">
              <Eye className="w-4 h-4 text-primary" />
              Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {COLOR_LABELS.map(({ key, label }) => (
                <span
                  key={key}
                  className="inline-flex items-center rounded-full px-3 py-1 font-score text-xs font-semibold border tracking-wide"
                  style={{
                    backgroundColor: `${colors[key]}22`,
                    borderColor: `${colors[key]}66`,
                    color: colors[key],
                  }}
                  data-ocid={`tenant_theme.preview_pill_${key}`}
                >
                  {label.split(" / ")[0]}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Save */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            className="gap-2"
            data-ocid="tenant_theme.save_button"
          >
            <Save className="w-4 h-4" />
            Save Theme
          </Button>
        </div>
      </div>
    </Layout>
  );
}
