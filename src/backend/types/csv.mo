import Debug "mo:core/Debug";
module {
  public type CSVImportStatus = { #processing; #completed; #partial; #error };

  public type CSVRowStatus = { #valid; #warning; #invalid };

  public type CSVRowValidation = {
    row_number : Nat;
    status : CSVRowStatus;
    reasons : [Text];
    raw_data : Text;
  };

  public type CSVImportHistory = {
    id : Text;
    user_principal : Text;
    org_id : ?Text;
    file_name : Text;
    row_count : Nat;
    success_count : Nat;
    error_count : Nat;
    linked_program_id : ?Text;
    imported_at : Nat64;
    import_status : CSVImportStatus;
    import_errors : [CSVRowValidation];
  };

  public type CSVColumnMapping = {
    date : ?Text;
    project : ?Text;
    description : Text;
    hours : Text;
    wages : ?Text;
    supplies : ?Text;
    contractors : ?Text;
    tags : ?Text;
    program_id : ?Text;
  };

  public type CSVImportPreview = {
    import_id : Text;
    rows : [CSVRowValidation];
    total_rows : Nat;
    valid_rows : Nat;
    warning_rows : Nat;
    invalid_rows : Nat;
  };
};
