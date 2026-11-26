import Map "mo:core/Map";
import Common "../types/common";
import LLMTypes "../types/llm";
import ActivityTypes "../types/activities";
import AuditTypes "../types/audit";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat64 "mo:core/Nat64";
import Array "mo:core/Array";
import ProfileTypes "../types/profiles";
import LLMLib "../lib/llm";

mixin (
  activities : Map.Map<Common.EntityId, ActivityTypes.RDActivity>,
  users : Map.Map<Common.EntityId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  llm_config : { var endpoint_url : Text; var api_key : Text; var is_configured : Bool },
) {
  /// Run (mock) LLM analysis on a single activity and persist results.
  public shared ({ caller }) func analyze_activity(
    activity_id : Common.EntityId,
  ) : async LLMTypes.LLMAnalysisResult {
    ignore caller;
    let activity = switch (activities.get(activity_id)) {
      case (?a) a;
      case null { Runtime.trap("activity not found") };
    };
    // Declare now BEFORE it is used in mock_analysis
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let result = LLMLib.mock_analysis(
      activity_id,
      activity.title,
      activity.description,
      activity.eligibility_score,
      activity.quantum_adjusted_score,
      activity.four_part_test_result,
      now,
    );
    let updated = {
      activity with
      ai_reasoning = ?result.ai_reasoning;
      ai_suggestions = result.ai_suggestions;
      ai_risk_flags = result.ai_risk_flags.map(
        func(f) {
          let sev = switch (f.severity) {
            case (#high) "high";
            case (#medium) "medium";
            case (#low) "low";
          };
          { severity = sev; description = f.description };
        },
      );
      ai_call_timestamp = ?now;
      ai_model_version = ?result.ai_model_version;
    };
    activities.add(activity_id, updated);
    let eid = "audit-ai-" # activity_id;
    audit_entries.add(eid, { id = eid; actor_principal = caller.toText(); action = "analyze_activity"; entity_type = "activity"; entity_id = activity_id; timestamp = now });
    result;
  };

  /// Admin: set the LLM endpoint URL and API key in canister config.
  public shared ({ caller }) func admin_set_llm_config(
    endpoint_url : Text,
    api_key : Text,
  ) : async () {
    let caller_text = caller.toText();
    switch (users.get(caller_text)) {
      case (?u) { if (u.role != #admin) { Runtime.trap("admin only") } };
      case null { Runtime.trap("not registered") };
    };
    llm_config.endpoint_url := endpoint_url;
    llm_config.api_key := api_key;
    llm_config.is_configured := (endpoint_url != "");
  };

  /// Read the current LLM config (is_configured only — key is redacted).
  public query ({ caller }) func get_llm_config() : async { endpoint_url : Text; is_configured : Bool } {
    ignore caller;
    { endpoint_url = llm_config.endpoint_url; is_configured = llm_config.is_configured };
  };
};
