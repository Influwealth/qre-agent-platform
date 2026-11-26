import List "mo:core/List";
import Int "mo:core/Int";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Common "../types/common";
import ActivityTypes "../types/activities";
import AuditTypes "../types/audit";
import ProfileTypes "../types/profiles";
import TaxTypes "../types/tax";
import TaxLib "../lib/tax";

mixin (
  activities    : Map.Map<Common.EntityId, ActivityTypes.RDActivity>,
  forms         : Map.Map<Common.EntityId, TaxTypes.Form6765Data>,
  users         : Map.Map<Common.UserId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  state         : { var next_id : Nat },
) {

  func next_id() : Text {
    state.next_id += 1;
    "tax-" # state.next_id.toText();
  };

  func now() : Nat64 { Int.abs(Time.now()).toNat64() };

  func audit(actor_p : Text, action : Text, etype : Text, eid : Text) {
    let id = next_id();
    audit_entries.add(
      id,
      {
        id;
        actor_principal = actor_p;
        action;
        entity_type = etype;
        entity_id   = eid;
        timestamp   = now();
      },
    );
  };

  func is_admin(principal : Principal) : Bool {
    let uid = principal.toText();
    switch (users.get(uid)) {
      case (?u) { u.role == #admin };
      case null { false };
    };
  };

  func activities_for_user_in_period(
    user_principal : Text,
    period_start   : Text,
    period_end     : Text,
  ) : [ActivityTypes.RDActivity] {
    let buf = List.empty<ActivityTypes.RDActivity>();
    for ((_, a) in activities.entries()) {
      if (
        a.user_principal == user_principal
        and a.status == #approved
        and a.start_date >= period_start
        and a.start_date <= period_end
      ) { buf.add(a) };
    };
    buf.toArray();
  };

  /// Generate a Form 6765 data object for a given period.
  public shared ({ caller }) func generate_form_6765(
    period_start : Text,
    period_end   : Text,
  ) : async TaxTypes.Form6765Data {
    let uid  = caller.toText();
    let id   = next_id();
    let acts = activities_for_user_in_period(uid, period_start, period_end);
    let qre  = TaxLib.aggregate_qre(acts);
    let credit = TaxLib.compute_credit(qre, 0.03, 0.0);
    let narrative = TaxLib.generate_narrative(
      uid, period_start, period_end,
      acts.size(), credit.qre_breakdown.wages / 150.0, qre.total_qre,
    );
    let form = TaxLib.generate_form_6765(uid, period_start, period_end, credit, narrative);
    let form_with_id : TaxTypes.Form6765Data = { form with id };
    forms.add(id, form_with_id);
    audit(uid, "generate_form_6765", "Form6765", id);
    form_with_id;
  };

  /// Retrieve a previously generated Form 6765 by ID.
  public query ({ caller }) func get_form_6765(
    form_id : Common.EntityId,
  ) : async ?TaxTypes.Form6765Data {
    let uid = caller.toText();
    switch (forms.get(form_id)) {
      case (?f) {
        if (f.user_principal == uid or is_admin(caller)) { ?f } else { null };
      };
      case null { null };
    };
  };

  /// List all Form 6765 records for the calling user.
  public query ({ caller }) func list_my_forms() : async [TaxTypes.Form6765Data] {
    let uid = caller.toText();
    let buf = List.empty<TaxTypes.Form6765Data>();
    for ((_, f) in forms.entries()) {
      if (f.user_principal == uid) { buf.add(f) };
    };
    buf.toArray();
  };

  /// Admin: compute IRS §41 credit for a given user/period.
  public shared ({ caller }) func admin_compute_credit(
    user_principal : Common.UserId,
    period_start   : Text,
    period_end     : Text,
  ) : async TaxTypes.CreditComputation {
    if (not is_admin(caller)) { Runtime.trap("Admin only") };
    let acts = activities_for_user_in_period(user_principal, period_start, period_end);
    let qre  = TaxLib.aggregate_qre(acts);
    TaxLib.compute_credit(qre, 0.03, 0.0);
  };

  /// Mark a Form 6765 as ready for submission (in-house workflow).
  public shared ({ caller }) func mark_form_ready(
    form_id : Common.EntityId,
  ) : async TaxTypes.Form6765Data {
    if (not is_admin(caller)) { Runtime.trap("Admin only") };
    let form = switch (forms.get(form_id)) {
      case (?f) { f };
      case null { Runtime.trap("Form not found") };
    };
    let updated = { form with status = #ready };
    forms.add(form_id, updated);
    audit(caller.toText(), "mark_form_ready", "Form6765", form_id);
    updated;
  };
};
