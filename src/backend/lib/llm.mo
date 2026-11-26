import Float "mo:core/Float";
import List "mo:core/List";
import ActivityTypes "../types/activities";
import LLMTypes "../types/llm";

module {
  public func get_config(
    cfg : { var endpoint_url : Text; var api_key : Text; var is_configured : Bool }
  ) : LLMTypes.LLMConfig {
    { endpoint_url = cfg.endpoint_url; api_key = "***"; is_configured = cfg.is_configured }
  };

  public func set_config(
    cfg : { var endpoint_url : Text; var api_key : Text; var is_configured : Bool },
    url : Text,
    key : Text,
  ) : () {
    cfg.endpoint_url := url;
    cfg.api_key := key;
    cfg.is_configured := true;
  };

  // Produce realistic IRC §41 AI reasoning based on actual scores and four-part result.
  // is_mock always true; real HTTP outcall deferred per doNotBuild.
  public func mock_analysis(
    activity_id : Text,
    title : Text,
    description : Text,
    classical_score : Float,
    quantum_score : Float,
    four_part : ActivityTypes.FourPartTestResult,
    now : Nat64,
  ) : LLMTypes.LLMAnalysisResult {
    let parts_passed : Nat =
      (if (four_part.permitted_purpose) { 1 } else { 0 }) +
      (if (four_part.technological_in_nature) { 1 } else { 0 }) +
      (if (four_part.elimination_of_uncertainty) { 1 } else { 0 }) +
      (if (four_part.process_of_experimentation) { 1 } else { 0 });
    let lower = description.toLower();
    let has_hypothesis = lower.contains(#text "hypothesis");
    let has_outcome    = lower.contains(#text "result") or lower.contains(#text "outcome");
    let is_short       = description.size() < 100;
    let reasoning : Text = if (parts_passed == 4 and quantum_score >= 80.0) {
      "[Mock AI] Strong IRC §41 qualification: all four statutory parts satisfied for '" # title #
      "'. Classical " # debug_show(classical_score) # ", quantum-adjusted " # debug_show(quantum_score) #
      ". " # four_part.notes
    } else if (parts_passed >= 3 and quantum_score >= 60.0) {
      "[Mock AI] Likely qualifying under IRC §41: " # debug_show(parts_passed) # "/4 parts met. Score " #
      debug_show(quantum_score) # ". " #
      (if (not four_part.permitted_purpose)       { "Permitted Purpose borderline. " } else { "" }) #
      (if (not four_part.technological_in_nature) { "Strengthen tech-nature evidence. " } else { "" }) #
      (if (not four_part.elimination_of_uncertainty) { "Add uncertainty language. " } else { "" }) #
      (if (not four_part.process_of_experimentation) { "Document experimental iterations. " } else { "" })
    } else {
      "[Mock AI] IRC §41 qualification uncertain: " # debug_show(parts_passed) # "/4 parts met. Score " #
      debug_show(quantum_score) # ". Significant improvements needed. " #
      (if (not four_part.permitted_purpose)         { "[FAIL] Permitted Purpose. " } else { "" }) #
      (if (not four_part.technological_in_nature)   { "[FAIL] Technological in Nature. " } else { "" }) #
      (if (not four_part.elimination_of_uncertainty){ "[FAIL] Elimination of Uncertainty. " } else { "" }) #
      (if (not four_part.process_of_experimentation){ "[FAIL] Process of Experimentation. " } else { "" })
    };
    let s1 = if (not has_hypothesis) {
      "Add a hypothesis statement to strengthen elimination-of-uncertainty."
    } else { "Link to a formal Experiment record for a verifiable audit trail." };
    let s2 = if (not has_outcome) {
      "Document the outcome: 'The result was...' or 'This approach failed because...'"
    } else { "Quantify outcomes with specific metrics for stronger IRS documentation." };
    let s3 = "Cross-reference related activities to show a sustained R&D process.";
    let risks = List.empty<LLMTypes.RiskFlag>();
    if (lower.contains(#text "routine")) {
      risks.add({ severity = #high; description = "Contains 'routine' - IRS may reclassify as non-qualifying maintenance." })
    };
    if (is_short) {
      risks.add({ severity = #medium; description = "Description under 100 chars. More detail required for audit defensibility." })
    };
    if (not (lower.contains(#text "experiment") or lower.contains(#text "test") or lower.contains(#text "prototype") or lower.contains(#text "iterate"))) {
      risks.add({ severity = #low; description = "No experimental keywords. Add language about trials, iterations, or proof-of-concept." })
    };
    { activity_id; ai_reasoning = reasoning; ai_suggestions = [s1, s2, s3];
      ai_risk_flags = risks.toArray(); ai_call_timestamp = now; ai_model_version = "mock-v1.0-qre-agent"; is_mock = true }
  };
};
