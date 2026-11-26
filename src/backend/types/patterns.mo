import Debug "mo:core/Debug";
module {
  public type PatternType = {
    #hours_trend;
    #vague_descriptions;
    #likely_missed;
    #high_scrutiny;
    #credential_gap;
  };

  public type PatternInsight = {
    id : Text;
    user_principal : Text;
    org_id : ?Text;
    pattern_type : PatternType;
    description : Text;
    time_window_start : Text;
    time_window_end : Text;
    related_activity_ids : [Text];
    suggested_actions : [Text];
    confidence_score : Float;
    created_at : Nat64;
  };
};
