import Map "mo:core/Map";
import Common "types/common";
import ProfileTypes "types/profiles";
import ProgramTypes "types/programs";
import ActivityTypes "types/activities";
import ExperimentTypes "types/experiments";
import RetroTypes "types/retro";
import ReportTypes "types/reports";
import AuditTypes "types/audit";
import CsvTypes "types/csv";
import OrgTypes "types/orgs";
import PatternTypes "types/patterns";
import TaxTypes "types/tax";
import TenantTypes "types/tenants";
import ProgramsMixin "mixins/programs-api";
import ActivitiesMixin "mixins/activities-api";
import ExperimentsMixin "mixins/experiments-api";
import RetroMixin "mixins/retro-api";
import ReportsMixin "mixins/reports-api";
import ProfilesMixin "mixins/profiles-api";
import CsvMixin "mixins/csv-api";
import LLMMixin "mixins/llm-api";
import OrgsMixin "mixins/orgs-api";
import PatternsMixin "mixins/patterns-api";
import TaxMixin "mixins/tax-api";
import TenantsMixin "mixins/tenants-api";
import XRTypes "types/xr";
import Int "mo:core/Int";
import Nat64 "mo:core/Nat64";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  // ─── Persistent state (enhanced orthogonal persistence) ───────────────────────────
  let users         = Map.empty<Common.UserId, ProfileTypes.UserProfile>();
  let programs      = Map.empty<Common.EntityId, ProgramTypes.RNDProgram>();
  let enrollments   = Map.empty<Common.EntityId, ProgramTypes.Enrollment>();
  let activities    = Map.empty<Common.EntityId, ActivityTypes.RDActivity>();
  let experiments   = Map.empty<Common.EntityId, ExperimentTypes.Experiment>();
  let retro_sessions = Map.empty<Common.EntityId, RetroTypes.RetroSession>();
  let reports       = Map.empty<Common.EntityId, ReportTypes.Report>();
  let audit_entries = Map.empty<Common.EntityId, AuditTypes.AuditEntry>();
  // v2.0 new state
  let csv_imports      = Map.empty<Common.EntityId, CsvTypes.CSVImportHistory>();
  let organizations    = Map.empty<Common.EntityId, OrgTypes.Organization>();
  let departments      = Map.empty<Common.EntityId, OrgTypes.Department>();
  let teams            = Map.empty<Common.EntityId, OrgTypes.Team>();
  let org_members      = Map.empty<Common.EntityId, OrgTypes.OrgMember>();
  let pattern_insights = Map.empty<Common.EntityId, PatternTypes.PatternInsight>();
  let forms            = Map.empty<Common.EntityId, TaxTypes.Form6765Data>();
  let tenants          = Map.empty<Common.EntityId, TenantTypes.Tenant>();
  let xr_sessions      = Map.empty<Common.EntityId, XRTypes.XRSession>();

  // Shared mutable counters wrapped in a record so mixins mutate by reference
  let state = { var next_id : Nat = 0 };
  // LLM config mutable record (endpoint wired by admin, mock by default)
  let llm_config = { var endpoint_url : Text = ""; var api_key : Text = ""; var is_configured : Bool = false };

  // ─── Mixin inclusions ──────────────────────────────────────────────────────────────────
  include ProfilesMixin(users, audit_entries, state);
  include ProgramsMixin(programs, enrollments, users, audit_entries, state);
  include ActivitiesMixin(activities, programs, users, audit_entries, state);
  include ExperimentsMixin(experiments, users, audit_entries, state);
  include RetroMixin(retro_sessions, activities, users, audit_entries, state);
  include ReportsMixin(activities, reports, programs, enrollments, users, audit_entries);
  include CsvMixin(activities, csv_imports, programs, users, audit_entries, llm_config, state);
  include LLMMixin(activities, users, audit_entries, llm_config);
  include OrgsMixin(organizations, departments, teams, org_members, activities, users, audit_entries, state);
  include PatternsMixin(pattern_insights, activities, users, audit_entries, state);
  include TaxMixin(activities, forms, users, audit_entries, state);
  include TenantsMixin(tenants, users, audit_entries, state);

  public shared(msg) func register_xr_session(device_type_str : Text) : async Text {
    let now = Nat64.fromNat(Int.abs(Time.now()));
    let session_id = "xr-" # msg.caller.toText() # "-" # debug_show(now);
    let device_type : XRTypes.XRDeviceType = switch (device_type_str) {
      case "quest"      #quest;
      case "hololens"   #hololens;
      case "vision_pro" #vision_pro;
      case "webxr"      #webxr;
      case _            #other;
    };
    let session : XRTypes.XRSession = {
      id             = session_id;
      user_principal = msg.caller.toText();
      device_type;
      started_at     = now;
      last_heartbeat = now;
      data_scope     = ["activities", "timeline", "forms"];
    };
    xr_sessions.add(session_id, session);
    session_id;
  };

  public shared(msg) func deregister_xr_session(session_id : Text) : async Bool {
    switch (xr_sessions.get(session_id)) {
      case null { false };
      case (?s) {
        if (s.user_principal == msg.caller.toText()) {
          ignore xr_sessions.remove(session_id);
          true;
        } else { false };
      };
    };
  };

  public query(msg) func get_active_xr_sessions() : async [XRTypes.XRSession] {
    ignore msg.caller;
    xr_sessions.values().toArray();
  };

  public shared(msg) func xr_heartbeat(session_id : Text) : async Bool {
    let now = Nat64.fromNat(Int.abs(Time.now()));
    switch (xr_sessions.get(session_id)) {
      case null { false };
      case (?s) {
        if (s.user_principal == msg.caller.toText()) {
          xr_sessions.add(session_id, { s with last_heartbeat = now });
          true;
        } else { false };
      };
    };
  };
};
