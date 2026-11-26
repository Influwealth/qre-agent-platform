import Map "mo:core/Map";
import ActivityTypes "types/activities";
import ProfileTypes "types/profiles";
import RetroTypes "types/retro";
import Common "types/common";
import ProgramTypes "types/programs";
import ReportTypes "types/reports";
import AuditTypes "types/audit";
import ExperimentTypes "types/experiments";

module {
  // ── Old type definitions (inline from .old/src/backend/types/) ─────────────

  type OldFourPartTestResult = {
    permitted_purpose : Bool;
    technological_in_nature : Bool;
    elimination_of_uncertainty : Bool;
    process_of_experimentation : Bool;
    notes : Text;
  };

  type OldRDActivity = {
    id : Text;
    user_principal : Text;
    program_id : ?Text;
    title : Text;
    description : Text;
    activity_type : { #retroactive; #ongoing };
    start_date : Text;
    end_date : ?Text;
    hours_spent : Float;
    tags : [Text];
    eligibility_score : Float;
    eligibility_label : { #eligible; #borderline; #ineligible };
    four_part_test_result : OldFourPartTestResult;
    quantum_adjusted_score : Float;
    agent_reasoning : Text;
    status : { #draft; #submitted; #approved; #rejected };
    admin_notes : ?Text;
    content_hash : Text;
    created_at : Nat64;
    updated_at : Nat64;
  };

  type OldUserProfile = {
    principal_id : Text;
    role : { #user; #admin };
    email : ?Text;
    created_at : Nat64;
    updated_at : Nat64;
  };

  type OldConversationEntry = {
    role : Text;
    content : Text;
    timestamp : Nat64;
  };

  type OldRetroSession = {
    id : Text;
    user_principal : Text;
    time_range_start : Text;
    time_range_end : Text;
    status : { #active; #completed };
    conversation : [OldConversationEntry];
    candidate_activities : [OldRDActivity];
    created_at : Nat64;
    updated_at : Nat64;
  };

  // ── Old actor stable signature ─────────────────────────────────────────────

  type OldActor = {
    users         : Map.Map<Text, OldUserProfile>;
    programs      : Map.Map<Text, ProgramTypes.RNDProgram>;
    enrollments   : Map.Map<Text, ProgramTypes.Enrollment>;
    activities    : Map.Map<Text, OldRDActivity>;
    experiments   : Map.Map<Text, ExperimentTypes.Experiment>;
    retro_sessions : Map.Map<Text, OldRetroSession>;
    reports       : Map.Map<Text, ReportTypes.Report>;
    audit_entries : Map.Map<Text, AuditTypes.AuditEntry>;
    state         : { var next_id : Nat };
  };

  // ── New actor stable signature ─────────────────────────────────────────────
  // (matches new main.mo exactly — new Maps are added, old Maps get migrated values)

  type NewFourPartTestResult = ActivityTypes.FourPartTestResult;
  type NewRDActivity        = ActivityTypes.RDActivity;
  type NewUserProfile       = ProfileTypes.UserProfile;
  type NewRetroSession      = RetroTypes.RetroSession;

  // ── Helper: upgrade one OldRDActivity → new RDActivity ────────────────────
  func upgradeActivity(old : OldRDActivity) : NewRDActivity {
    {
      old with
      ai_reasoning      = null : ?Text;
      ai_suggestions    = [] : [Text];
      ai_risk_flags     = [] : [{ severity : Text; description : Text }];
      ai_call_timestamp = null : ?Nat64;
      ai_model_version  = null : ?Text;
      department_id     = null : ?Text;
      team_id           = null : ?Text;
      wages             = null : ?Float;
      supplies          = null : ?Float;
      contractors       = null : ?Float;
    };
  };

  // ── Helper: upgrade one OldUserProfile → new UserProfile ──────────────────
  func upgradeProfile(old : OldUserProfile) : NewUserProfile {
    {
      old with
      tenant_id       = null : ?Text;
      org_id          = null : ?Text;
      is_in_house_prep = false;
    };
  };

  // ── Helper: upgrade one OldRetroSession → new RetroSession ────────────────
  func upgradeRetroSession(old : OldRetroSession) : NewRetroSession {
    let newCandidates = old.candidate_activities.map(
      func(a) { upgradeActivity(a) }
    );
    { old with candidate_activities = newCandidates };
  };

  // ── Public run function ────────────────────────────────────────────────────
  public func run(old : OldActor) : {
    users         : Map.Map<Text, NewUserProfile>;
    programs      : Map.Map<Text, ProgramTypes.RNDProgram>;
    enrollments   : Map.Map<Text, ProgramTypes.Enrollment>;
    activities    : Map.Map<Text, NewRDActivity>;
    experiments   : Map.Map<Text, ExperimentTypes.Experiment>;
    retro_sessions : Map.Map<Text, NewRetroSession>;
    reports       : Map.Map<Text, ReportTypes.Report>;
    audit_entries : Map.Map<Text, AuditTypes.AuditEntry>;
    state         : { var next_id : Nat };
  } {
    let newUsers = old.users.map<Text, OldUserProfile, NewUserProfile>(
      func(_k, v) { upgradeProfile(v) }
    );
    let newActivities = old.activities.map<Text, OldRDActivity, NewRDActivity>(
      func(_k, v) { upgradeActivity(v) }
    );
    let newRetroSessions = old.retro_sessions.map<Text, OldRetroSession, NewRetroSession>(
      func(_k, v) { upgradeRetroSession(v) }
    );
    {
      users          = newUsers;
      programs       = old.programs;
      enrollments    = old.enrollments;
      activities     = newActivities;
      experiments    = old.experiments;
      retro_sessions = newRetroSessions;
      reports        = old.reports;
      audit_entries  = old.audit_entries;
      state          = old.state;
    };
  };
};
