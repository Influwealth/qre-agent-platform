import TenantTypes "../types/tenants";
module {
  public func default_color_palette() : TenantTypes.ColorPalette {
    {
      primary = "#6366f1";
      eligible = "#22c55e";
      borderline = "#f59e0b";
      ineligible = "#ef4444";
    };
  };

  public func create_tenant(
    id : Text,
    name : Text,
    contact_email : ?Text,
    plan : Text,
    seats : Nat,
    now : Nat64,
  ) : TenantTypes.Tenant {
    {
      id;
      name;
      logo_url = null;
      color_palette = default_color_palette();
      domain = null;
      contact_email;
      billing_metadata = { plan; seats; billing_email = contact_email };
      created_at = now;
      updated_at = now;
    };
  };

  public func update_theme(
    tenant : TenantTypes.Tenant,
    palette : TenantTypes.ColorPalette,
    logo_url : ?Text,
    now : Nat64,
  ) : TenantTypes.Tenant {
    { tenant with color_palette = palette; logo_url; updated_at = now };
  };
};
