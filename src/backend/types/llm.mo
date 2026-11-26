import Debug "mo:core/Debug";
module {
  public type RiskSeverity = { #high; #medium; #low };

  public type RiskFlag = {
    severity : RiskSeverity;
    description : Text;
  };

  public type LLMAnalysisResult = {
    activity_id : Text;
    ai_reasoning : Text;
    ai_suggestions : [Text];
    ai_risk_flags : [RiskFlag];
    ai_call_timestamp : Nat64;
    ai_model_version : Text;
    is_mock : Bool;
  };

  public type LLMConfig = {
    endpoint_url : Text;
    api_key : Text;
    is_configured : Bool;
  };
};
