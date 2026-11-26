import List "mo:core/List";
import Text "mo:core/Text";
import CsvTypes "../types/csv";
import Float "mo:core/Float";
import Int "mo:core/Int";
module {
  // Split a single CSV line by commas, respecting basic double-quote grouping.
  public func parse_csv_line(line : Text) : [Text] {
    // Naive comma split — avoids char literal comparison issues with double-quote
    let raw_fields = line.split(#char ',').toArray();
    // Trim whitespace and strip surrounding double-quotes from each field
    let buf = List.empty<Text>();
    for (f in raw_fields.vals()) {
      let t = f.trim(#char ' ');
      let stripped = if (t.size() >= 2) {
        let chars = t.toArray();
        if (chars[0] == '\"' and chars[t.size() - 1] == '\"') {
          Text.fromIter(t.chars().enumerate().filter(func((i, _)) = i > 0 and i < t.size() - 1).map(func((_, c)) = c))
        } else { t }
      } else { t };
      buf.add(stripped);
    };
    buf.toArray()
  };

  // Parse all lines of raw CSV, returning rows of fields (skips first/header line).
  public func parse_csv(raw : Text) : [[Text]] {
    let lines = raw.split(#char '\n').toArray();
    let rows = List.empty<[Text]>();
    var first = true;
    for (line in lines.vals()) {
      let trimmed = line.trimEnd(#char '\r').trimEnd(#char ' ');
      if (first) {
        first := false;
      } else if (trimmed.size() > 0) {
        rows.add(parse_csv_line(trimmed));
      };
    };
    rows.toArray()
  };

  func parseFloat(s : Text) : ?Float {
    let t = s.trim(#char ' ');
    if (t.size() == 0) { return null };
    switch (Int.fromText(t)) {
      case (?n) ?n.toFloat();
      case null null
    }
  };

  func isValidDate(d : Text) : Bool {
    let s = d.trim(#char ' ');
    if (s.size() != 10) { return false };
    let chars = s.toArray();
    let sep = chars[4];
    if (sep != '-' and sep != '/') { return false };
    chars[7] == sep
  };

  func isOlderThan3Years(date : Text) : Bool {
    if (date.size() < 4) { return false };
    let first4 = Text.fromIter(date.chars().take(4));
    switch (Int.fromText(first4)) {
      case (?y) { y <= 2021 };
      case null { false };
    }
  };

  // Validate a single CSV row against required column mappings.
  // Positional: 0=date, 1=project/title, 2=description, 3=hours, 4=wages, 5=supplies, 6=contractors, 7=tags
  public func validate_row(
    row_number : Nat,
    raw_data : Text,
    _mapping : CsvTypes.CSVColumnMapping,
  ) : CsvTypes.CSVRowValidation {
    let fields = parse_csv_line(raw_data);
    let reasons = List.empty<Text>();
    var status : CsvTypes.CSVRowStatus = #valid;
    let get = func(idx : Nat) : Text {
      if (idx < fields.size()) { fields[idx].trim(#char ' ') } else { "" }
    };
    let description = get(2);
    if (description.size() < 10) {
      status := #invalid;
      reasons.add("Description required and must be at least 10 characters");
    };
    switch (parseFloat(get(3))) {
      case null {
        status := #invalid;
        reasons.add("Hours must be a valid number");
      };
      case (?h) {
        if (h <= 0.0) {
          status := #invalid;
          reasons.add("Hours must be positive");
        } else if (h > 9999.0) {
          status := #invalid;
          reasons.add("Hours must not exceed 9999");
        } else if (h > 320.0) {
          if (status == #valid) { status := #warning };
          reasons.add("Overclaim risk: single activity exceeds 320 hours");
        };
      };
    };
    let date_str = get(0);
    if (date_str.size() > 0) {
      if (not isValidDate(date_str)) {
        status := #invalid;
        reasons.add("Date must be YYYY-MM-DD or YYYY/MM/DD format");
      } else if (isOlderThan3Years(date_str)) {
        if (status == #valid) { status := #warning };
        reasons.add("Retroactive cutoff: contemporaneous records required");
      };
    };
    if (description.size() >= 10 and description.size() < 100 and status != #invalid) {
      if (status == #valid) { status := #warning };
      reasons.add("Short description: add detail for better classification");
    };
    { row_number; status; reasons = reasons.toArray(); raw_data }
  };

  // Build a CSVImportPreview from validated rows.
  public func build_preview(
    import_id : Text,
    rows : [CsvTypes.CSVRowValidation],
  ) : CsvTypes.CSVImportPreview {
    var valid = 0;
    var warning = 0;
    var invalid = 0;
    for (r in rows.vals()) {
      switch (r.status) {
        case (#valid)   { valid   += 1 };
        case (#warning) { warning += 1 };
        case (#invalid) { invalid += 1 };
      };
    };
    { import_id; rows; total_rows = rows.size(); valid_rows = valid; warning_rows = warning; invalid_rows = invalid }
  };

  public type RDActivityInput = {
    user_principal : Text;
    title : Text;
    description : Text;
    hours_spent : Float;
    start_date : Text;
    end_date : ?Text;
    wages : ?Float;
    supplies : ?Float;
    contractors : ?Float;
    tags : [Text];
  };

  // Build an RDActivityInput from a positionally-mapped CSV row. Returns null if invalid.
  public func build_activity_from_row(
    row : [Text],
    _mapping : CsvTypes.CSVColumnMapping,
    user_principal : Text,
  ) : ?RDActivityInput {
    let get = func(idx : Nat) : Text {
      if (idx < row.size()) { row[idx].trim(#char ' ') } else { "" }
    };
    let description = get(2);
    if (description.size() < 10) { return null };
    let hours = switch (parseFloat(get(3))) {
      case (?h) { if (h > 0.0 and h <= 9999.0) h else { return null } };
      case null { return null };
    };
    let d0 = get(0);
    let start_date = if (d0.size() > 0) d0 else "unknown";
    let title_raw = get(1);
    let title = if (title_raw.size() >= 10) title_raw else {
      let d50 = Text.fromIter(description.chars().take(50));
      if (d50.size() >= 10) d50 else { return null }
    };
    let tags_str = get(7);
    let tags : [Text] = if (tags_str.size() > 0) tags_str.split(#char ';').toArray() else [];
    ?{ user_principal; title; description; hours_spent = hours; start_date; end_date = null;
       wages = parseFloat(get(4)); supplies = parseFloat(get(5)); contractors = parseFloat(get(6)); tags }
  };
};
