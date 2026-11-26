import Int "mo:core/Int";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Common "../types/common";
import CsvTypes "../types/csv";
import ActivityTypes "../types/activities";
import ProgramTypes "../types/programs";
import ProfileTypes "../types/profiles";
import AuditTypes "../types/audit";
import LLMTypes "../types/llm";
import CsvLib "../lib/csv";
import ClassifierLib "../lib/classifier";
import LLMLib "../lib/llm";
import List "mo:core/List";

mixin (
  activities    : Map.Map<Common.EntityId, ActivityTypes.RDActivity>,
  csv_imports   : Map.Map<Common.EntityId, CsvTypes.CSVImportHistory>,
  programs      : Map.Map<Common.EntityId, ProgramTypes.RNDProgram>,
  users         : Map.Map<Common.EntityId, ProfileTypes.UserProfile>,
  audit_entries : Map.Map<Common.EntityId, AuditTypes.AuditEntry>,
  llm_config    : { var endpoint_url : Text; var api_key : Text; var is_configured : Bool },
  state         : { var next_id : Nat },
) {
  /// Preview a CSV payload before committing.
  /// Returns row-level validation results and row counts.
  public shared ({ caller }) func preview_csv_import(
    file_name : Text,
    raw_csv   : Text,
    mapping   : CsvTypes.CSVColumnMapping,
  ) : async CsvTypes.CSVImportPreview {
    let import_id = "csv-prev-" # state.next_id.toText();
    state.next_id += 1;
    // Split CSV by newline; first line is header
    let lines_arr = raw_csv.split(#char '\n').toArray();
    var row_num : Nat = 0;
    let rows_buf = List.empty<CsvTypes.CSVRowValidation>();
    for (line in lines_arr.vals()) {
      let trimmed = line.trim(#char ' ');
      if (row_num > 0 and trimmed != "") {
        rows_buf.add(CsvLib.validate_row(row_num, trimmed, mapping));
      };
      row_num += 1;
    };
    let rows = rows_buf.toArray();
    let preview = CsvLib.build_preview(import_id, rows);
    csv_imports.add(
      import_id,
      {
        id                = import_id;
        user_principal    = caller.toText();
        org_id            = null;
        file_name;
        row_count         = rows.size();
        success_count     = preview.valid_rows;
        error_count       = preview.invalid_rows;
        linked_program_id = null;
        imported_at       = Int.abs(Time.now()).toNat64();
        import_status     = #processing;
        import_errors     = rows;
      },
    );
    let audit_id = "csv-audit-" # state.next_id.toText();
    state.next_id += 1;
    audit_entries.add(
      audit_id,
      {
        id              = audit_id;
        actor_principal = caller.toText();
        action          = "preview_csv_import";
        entity_type     = "CSVImport";
        entity_id       = import_id;
        timestamp       = Int.abs(Time.now()).toNat64();
      },
    );
    preview;
  };

  /// Commit a previously previewed import batch.
  /// Runs the deterministic classifier + mock LLM on each valid row and creates RDActivity records.
  public shared ({ caller }) func confirm_csv_import(
    import_id         : Text,
    linked_program_id : ?Common.EntityId,
  ) : async CsvTypes.CSVImportHistory {
    let history = switch (csv_imports.get(import_id)) {
      case (?h) h;
      case null { Runtime.trap("Import not found: " # import_id) };
    };
    if (history.user_principal != caller.toText()) {
      Runtime.trap("Not authorized");
    };
    let uid          = caller.toText();
    let now          = Int.abs(Time.now()).toNat64();
    // Count caller's existing approved activities for quantum score context
    var approved_count : Nat = 0;
    var total_count    : Nat = 0;
    for ((_, a) in activities.entries()) {
      if (a.user_principal == uid) {
        total_count += 1;
        if (a.status == #approved) { approved_count += 1 };
      };
    };
    // Re-parse the raw CSV from the import rows and classify each valid row
    for (row_val in history.import_errors.vals()) {
      if (row_val.status != #invalid) {
        let fields = CsvLib.parse_csv_line(row_val.raw_data);
        switch (CsvLib.build_activity_from_row(fields, { date = null; project = null; description = ""; hours = ""; wages = null; supplies = null; contractors = null; tags = null; program_id = null }, uid)) {
          case null {};
          case (?inp) {
            let classification = ClassifierLib.classify(
              inp.title,
              inp.description,
              inp.hours_spent,
              approved_count,
              total_count,
            );
            let activity_id = "csv-act-" # state.next_id.toText();
            state.next_id += 1;
            let ai_result = LLMLib.mock_analysis(
              activity_id,
              inp.title,
              inp.description,
              classification.eligibility_score,
              classification.quantum_adjusted_score,
              classification.four_part_test,
              now,
            );
            let content_hash = ClassifierLib.computeContentHash(inp.title, inp.description, inp.hours_spent);
            let new_activity : ActivityTypes.RDActivity = {
              id                     = activity_id;
              user_principal         = uid;
              program_id             = linked_program_id;
              title                  = inp.title;
              description            = inp.description;
              activity_type          = #ongoing;
              start_date             = inp.start_date;
              end_date               = inp.end_date;
              hours_spent            = inp.hours_spent;
              tags                   = inp.tags;
              eligibility_score      = classification.eligibility_score;
              eligibility_label      = classification.eligibility_label;
              four_part_test_result  = classification.four_part_test;
              quantum_adjusted_score = classification.quantum_adjusted_score;
              agent_reasoning        = classification.agent_reasoning;
              status                 = #draft;
              admin_notes            = null;
              content_hash;
              ai_reasoning           = ?ai_result.ai_reasoning;
              ai_suggestions         = ai_result.ai_suggestions;
              ai_risk_flags          = ai_result.ai_risk_flags.map<LLMTypes.RiskFlag, { severity : Text; description : Text }>(
                func(f) {
                  let sev = switch (f.severity) {
                    case (#high)   "high";
                    case (#medium) "medium";
                    case (#low)    "low";
                  };
                  { severity = sev; description = f.description };
                },
              );
              ai_call_timestamp      = ?now;
              ai_model_version       = ?ai_result.ai_model_version;
              department_id          = null;
              team_id                = null;
              wages                  = inp.wages;
              supplies               = inp.supplies;
              contractors            = inp.contractors;
              created_at             = now;
              updated_at             = now;
            };
            activities.add(activity_id, new_activity);
            total_count += 1;
          };
        };
      };
    };
    let updated : CsvTypes.CSVImportHistory = {
      history with
      import_status     = #completed;
      linked_program_id = linked_program_id;
    };
    csv_imports.add(import_id, updated);
    let audit_id = "csv-audit-" # state.next_id.toText();
    state.next_id += 1;
    audit_entries.add(
      audit_id,
      {
        id              = audit_id;
        actor_principal = uid;
        action          = "confirm_csv_import";
        entity_type     = "CSVImport";
        entity_id       = import_id;
        timestamp       = now;
      },
    );
    updated;
  };

  /// List import history for the calling user.
  public query ({ caller }) func list_my_csv_imports() : async [CsvTypes.CSVImportHistory] {
    let uid = caller.toText();
    let buf = List.empty<CsvTypes.CSVImportHistory>();
    for ((_, h) in csv_imports.entries()) {
      if (h.user_principal == uid) { buf.add(h) };
    };
    buf.toArray();
  };

  /// Admin: list import history across all users, optionally filtered by org.
  public query ({ caller }) func admin_list_csv_imports(
    org_id : ?Text,
  ) : async [CsvTypes.CSVImportHistory] {
    ignore caller;
    let buf = List.empty<CsvTypes.CSVImportHistory>();
    for ((_, h) in csv_imports.entries()) {
      switch (org_id) {
        case (?oid) { if (h.org_id == ?oid) { buf.add(h) } };
        case null   { buf.add(h) };
      };
    };
    buf.toArray();
  };

  /// Export a CSV of rejected rows with reasons for a given import.
  public query ({ caller }) func export_import_errors(
    import_id : Common.EntityId,
  ) : async Text {
    ignore caller;
    let history = switch (csv_imports.get(import_id)) {
      case (?h) h;
      case null { Runtime.trap("Import not found") };
    };
    var csv = "row_number,status,reasons,raw_data\n";
    for (r in history.import_errors.vals()) {
      let status_str = switch (r.status) {
        case (#valid)   "valid";
        case (#warning) "warning";
        case (#invalid) "invalid";
      };
      var reasons_str = "";
      var first_reason = true;
      for (reason in r.reasons.vals()) {
        if (not first_reason) { reasons_str #= "; " };
        reasons_str #= reason;
        first_reason := false;
      };
      csv #= r.row_number.toText() # "," # status_str # ","
           # "\"" # reasons_str # "\"" # ","
           # "\"" # r.raw_data    # "\"" # "\n";
    };
    csv;
  };
};
