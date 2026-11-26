import Map "mo:core/Map";
import Common "../types/common";
import TenantTypes "../types/tenants";
import AuditTypes "../types/audit";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Nat64 "mo:core/Nat64";
import ProfileTypes "../types/profiles";
import TenantLib "../lib/tenants";

mixin (
  tenants : Map.Map<Common.EntityId, TenantTypes.Tenant>,
  users : Map.Map<Common.EntityId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  state : { var next_id : Nat },
) {
  /// Admin: create a new tenant.
  public shared ({ caller }) func admin_create_tenant(
    name : Text,
    contact_email : ?Text,
    plan : Text,
    seats : Nat,
  ) : async TenantTypes.Tenant {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let id = "tenant-" # state.next_id.toText();
    state.next_id += 1;
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let t = TenantLib.create_tenant(id, name, contact_email, plan, seats, now);
    tenants.add(id, t);
    let entry_id = "audit-" # state.next_id.toText();
    state.next_id += 1;
    audit_entries.add(entry_id, { id = entry_id; actor_principal = caller_text; action = "create_tenant"; entity_type = "tenant"; entity_id = id; timestamp = now });
    t;
  };

  /// Admin: update tenant theme (colors, logo).
  public shared ({ caller }) func admin_update_tenant_theme(
    tenant_id : Common.EntityId,
    palette : TenantTypes.ColorPalette,
    logo_url : ?Text,
  ) : async TenantTypes.Tenant {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let existing = switch (tenants.get(tenant_id)) {
      case (?t) t;
      case null { Runtime.trap("tenant not found") };
    };
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let updated = TenantLib.update_theme(existing, palette, logo_url, now);
    tenants.add(tenant_id, updated);
    updated;
  };

  /// Read tenant config (used by frontend for white-label theming).
  public query ({ caller }) func get_tenant(
    tenant_id : Common.EntityId,
  ) : async ?TenantTypes.Tenant {
    ignore caller;
    tenants.get(tenant_id);
  };

  /// Admin: list all tenants.
  public query ({ caller }) func admin_list_tenants() : async [TenantTypes.Tenant] {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    var result : [TenantTypes.Tenant] = [];
    for ((_, t) in tenants.entries()) {
      result := result.concat([t]);
    };
    result;
  };
};
