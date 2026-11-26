import Map "mo:core/Map";
import Common "../types/common";
import OrgTypes "../types/orgs";
import AuditTypes "../types/audit";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Nat64 "mo:core/Nat64";
import ProfileTypes "../types/profiles";
import ActivityTypes "../types/activities";
import OrgLib "../lib/orgs";
import List "mo:core/List";

mixin (
  organizations : Map.Map<Common.EntityId, OrgTypes.Organization>,
  departments : Map.Map<Common.EntityId, OrgTypes.Department>,
  teams : Map.Map<Common.EntityId, OrgTypes.Team>,
  org_members : Map.Map<Common.EntityId, OrgTypes.OrgMember>,
  activities : Map.Map<Common.EntityId, ActivityTypes.RDActivity>,
  users : Map.Map<Common.EntityId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  state : { var next_id : Nat },
) {
  /// Admin: create an organization.
  public shared ({ caller }) func admin_create_org(
    name : Text,
    tenant_id : ?Text,
  ) : async OrgTypes.Organization {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let id = "org-" # state.next_id.toText();
    state.next_id += 1;
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let org = OrgLib.create_org(id, tenant_id, name, now);
    organizations.add(id, org);
    let eid = "audit-" # state.next_id.toText();
    state.next_id += 1;
    audit_entries.add(eid, { id = eid; actor_principal = caller_text; action = "create_org"; entity_type = "organization"; entity_id = id; timestamp = now });
    org;
  };

  /// Admin: create a department within an org.
  public shared ({ caller }) func admin_create_dept(
    org_id : Common.EntityId,
    name : Text,
  ) : async OrgTypes.Department {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    if (organizations.get(org_id) == null) { Runtime.trap("org not found") };
    let id = "dept-" # state.next_id.toText();
    state.next_id += 1;
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let dept = OrgLib.create_dept(id, org_id, name, now);
    departments.add(id, dept);
    dept;
  };

  /// Admin: create a team within a department.
  public shared ({ caller }) func admin_create_team(
    dept_id : Common.EntityId,
    name : Text,
  ) : async OrgTypes.Team {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    if (departments.get(dept_id) == null) { Runtime.trap("dept not found") };
    let id = "team-" # state.next_id.toText();
    state.next_id += 1;
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let team = OrgLib.create_team(id, dept_id, name, now);
    teams.add(id, team);
    team;
  };

  /// Add the calling user as a member of an org.
  public shared ({ caller }) func join_org(
    org_id : Common.EntityId,
    dept_id : ?Common.EntityId,
    team_id : ?Common.EntityId,
  ) : async OrgTypes.OrgMember {
    let caller_text = caller.toText();
    if (organizations.get(org_id) == null) { Runtime.trap("org not found") };
    let id = "member-" # state.next_id.toText();
    state.next_id += 1;
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let member = OrgLib.add_member(id, caller_text, org_id, dept_id, team_id, "member", now);
    org_members.add(id, member);
    member;
  };

  /// Return a department-level QRE report.
  public query ({ caller }) func get_dept_qre_report(
    dept_id : Common.EntityId,
  ) : async OrgTypes.DeptQREReport {
    ignore caller;
    let dept_name = switch (departments.get(dept_id)) {
      case (?d) d.name;
      case null dept_id;
    };
    let buf = List.empty<ActivityTypes.RDActivity>();
    for ((_, a) in activities.entries()) {
      buf.add(a);
    };
    OrgLib.dept_qre_report(dept_id, dept_name, buf.toArray());
  };


  /// Return org memberships for the calling user.
  public query ({ caller }) func list_my_org_membership() : async [OrgTypes.OrgMember] {
    let caller_text = caller.toText();
    let buf = List.empty<OrgTypes.OrgMember>();
    for ((_, m) in org_members.entries()) {
      if (m.user_principal == caller_text) {
        buf.add(m);
      };
    };
    buf.toArray();
  };

  /// List members of an org.
  public query ({ caller }) func list_org_members(
    org_id : Common.EntityId,
  ) : async [OrgTypes.OrgMember] {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let buf2 = List.empty<OrgTypes.OrgMember>();
    for ((_, m) in org_members.entries()) {
      if (m.org_id == org_id) {
        buf2.add(m);
      };
    };
    buf2.toArray();
  };
};
