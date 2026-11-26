import Map "mo:core/Map";
import Common "../types/common";
import PatternTypes "../types/patterns";
import AuditTypes "../types/audit";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Nat64 "mo:core/Nat64";
import ProfileTypes "../types/profiles";
import ActivityTypes "../types/activities";
import List "mo:core/List";

mixin (
  pattern_insights : Map.Map<Common.EntityId, PatternTypes.PatternInsight>,
  activities : Map.Map<Common.EntityId, ActivityTypes.RDActivity>,
  users : Map.Map<Common.EntityId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  state : { var next_id : Nat },
) {
  /// Trigger a pattern scan for the calling user and persist results.
  public shared ({ caller }) func run_pattern_analysis() : async [PatternTypes.PatternInsight] {
    let caller_text = caller.toText();
    let now : Nat64 = Int.abs(Time.now()).toNat64();
    let user_activity_ids_buf = List.empty<Text>();
    var total_hours : Float = 0.0;
    var vague_count : Nat = 0;
    let high_scrutiny_buf = List.empty<Text>();
    for ((_, a) in activities.entries()) {
      if (a.user_principal == caller_text) {
        user_activity_ids_buf.add(a.id);
        total_hours += a.hours_spent;
        if (a.description.size() < 100) { vague_count += 1 };
        if (a.quantum_adjusted_score < 60.0 and a.hours_spent > 100.0) {
          high_scrutiny_buf.add(a.id);
        };
      };
    };
    let user_activity_ids = user_activity_ids_buf.toArray();
    let high_scrutiny = high_scrutiny_buf.toArray();
    let insights_buf = List.empty<PatternTypes.PatternInsight>();
    if (vague_count > 0) {
      let id = "insight-vague-" # state.next_id.toText();
      state.next_id += 1;
      let insight : PatternTypes.PatternInsight = {
        id;
        user_principal = caller_text;
        org_id = null;
        pattern_type = #vague_descriptions;
        description = "You have " # vague_count.toText() # " activities with short descriptions (< 100 chars). Adding more detail improves IRC §41 defensibility.";
        time_window_start = "";
        time_window_end = "";
        related_activity_ids = user_activity_ids;
        suggested_actions = ["Expand descriptions to include technical uncertainty and methods used"];
        confidence_score = 0.9;
        created_at = now;
      };
      pattern_insights.add(id, insight);
      insights_buf.add(insight);
    };
    if (high_scrutiny.size() > 0) {
      let id = "insight-scrutiny-" # state.next_id.toText();
      state.next_id += 1;
      let insight : PatternTypes.PatternInsight = {
        id;
        user_principal = caller_text;
        org_id = null;
        pattern_type = #high_scrutiny;
        description = "You have " # high_scrutiny.size().toText() # " activities with high IRS scrutiny risk (quantum score < 60, hours > 100). Review these for stronger documentation.";
        time_window_start = "";
        time_window_end = "";
        related_activity_ids = high_scrutiny;
        suggested_actions = ["Add experimental results and hypothesis details", "Consider splitting large hour blocks into granular activity records"];
        confidence_score = 0.85;
        created_at = now;
      };
      pattern_insights.add(id, insight);
      insights_buf.add(insight);
    };
    insights_buf.toArray();
  };

  /// Return persisted pattern insights for the calling user.
  public query ({ caller }) func list_my_insights() : async [PatternTypes.PatternInsight] {
    let caller_text = caller.toText();
    let buf = List.empty<PatternTypes.PatternInsight>();
    for ((_, i) in pattern_insights.entries()) {
      if (i.user_principal == caller_text) {
        buf.add(i);
      };
    };
    buf.toArray();
  };

  /// Admin: run org-level pattern analysis.
  public shared ({ caller }) func admin_run_org_pattern_analysis(
    org_id : Text,
  ) : async [PatternTypes.PatternInsight] {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let now : Nat64 = Int.abs(Time.now()).toNat64();
    var dept_hours : Float = 0.0;
    let dept_ids_buf = List.empty<Text>();
    for ((_, a) in activities.entries()) {
      dept_hours += a.hours_spent;
      dept_ids_buf.add(a.id);
    };
    let dept_ids = dept_ids_buf.toArray();
    let insights_buf = List.empty<PatternTypes.PatternInsight>();
    if (dept_ids.size() > 0) {
      let id = "insight-org-" # org_id # "-" # state.next_id.toText();
      state.next_id += 1;
      let insight : PatternTypes.PatternInsight = {
        id;
        user_principal = caller_text;
        org_id = ?org_id;
        pattern_type = #hours_trend;
        description = "Org " # org_id # " has " # dept_ids.size().toText() # " total activities with " # debug_show(dept_hours) # " hours logged.";
        time_window_start = "";
        time_window_end = "";
        related_activity_ids = dept_ids;
        suggested_actions = ["Review department-level QRE reports for optimization opportunities"];
        confidence_score = 0.8;
        created_at = now;
      };
      pattern_insights.add(id, insight);
      insights_buf.add(insight);
    };
    insights_buf.toArray();
  };

  /// Admin: list all insights, optionally scoped to an org.
  public query ({ caller }) func admin_list_insights(
    org_id : ?Text,
  ) : async [PatternTypes.PatternInsight] {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    let buf = List.empty<PatternTypes.PatternInsight>();
    for ((_, i) in pattern_insights.entries()) {
      let matches = switch (org_id) {
        case null true;
        case (?oid) i.org_id == ?oid;
      };
      if (matches) {
        buf.add(i);
      };
    };
    buf.toArray();
  };
};
