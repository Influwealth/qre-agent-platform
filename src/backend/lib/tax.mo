import Array "mo:core/Array";
import Float "mo:core/Float";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import ActivityTypes "../types/activities";
import TaxTypes "../types/tax";

module {
  // ── helpers ───────────────────────────────────────────────────────────────

  func float_to_dollars(f : Float) : Text {
    let cents = Int.abs((f * 100.0).toInt());
    let whole = cents / 100;
    let frac  = cents % 100;
    let frac_str = if (frac < 10) { "0" # frac.toText() } else { frac.toText() };
    "$" # whole.toText() # "." # frac_str;
  };

  func field(
    id : Text, lbl : Text, value : ?Text,
    auto : Bool, required : Bool,
  ) : TaxTypes.Form6765Field {
    { field_id = id; field_label = lbl; value; is_auto_populated = auto; is_required = required };
  };

  // ── aggregate_qre ─────────────────────────────────────────────────────────

  public func aggregate_qre(activities : [ActivityTypes.RDActivity]) : TaxTypes.QREBreakdown {
    var wages       : Float = 0.0;
    var supplies    : Float = 0.0;
    var contractors : Float = 0.0;
    for (a in activities.vals()) {
      if (a.eligibility_label == #eligible) {
        wages       += (switch (a.wages)       { case (?w) w; case null a.hours_spent * 150.0 });
        supplies    += (switch (a.supplies)    { case (?s) s; case null 0.0 });
        contractors += (switch (a.contractors) { case (?c) c * 0.65; case null 0.0 });
      };
    };
    let total_qre = wages + supplies + contractors;
    { wages; supplies; contractors; total_qre };
  };

  // ── compute_credit ────────────────────────────────────────────────────────

  public func compute_credit(
    qre : TaxTypes.QREBreakdown,
    fixed_base_pct : Float,
    gross_receipts : Float,
  ) : TaxTypes.CreditComputation {
    // IRC §41 regular research credit: 20% of QRE above base amount
    // Base amount = fixed_base_percentage * average annual gross receipts
    let base_amount = fixed_base_pct * gross_receipts;
    let incremental_qre = if (qre.total_qre > base_amount) { qre.total_qre - base_amount } else { 0.0 };
    let computed_credit = incremental_qre * 0.20;
    { base_amount; fixed_base_percentage = fixed_base_pct; gross_receipts; computed_credit; qre_breakdown = qre };
  };

  // ── build_form_6765_fields ────────────────────────────────────────────────

  public func build_form_6765_fields(
    _user_principal : Text,
    _period         : Text,
    qre             : TaxTypes.QREBreakdown,
    credit          : TaxTypes.CreditComputation,
    _activities     : [ActivityTypes.RDActivity],
  ) : ([TaxTypes.Form6765Field], [TaxTypes.Form6765Field], [TaxTypes.Form6765Field]) {
    // Part I — Increased Research Activities
    let part_one : [TaxTypes.Form6765Field] = [
      field("1a", "Wages from research activities",    ?float_to_dollars(qre.wages),       true,  true),
      field("1b", "Cost of supplies",                  ?float_to_dollars(qre.supplies),    true,  false),
      field("1c", "Rental or lease cost",              null,                               false, false),
      field("1d", "Contract research expenses",        ?float_to_dollars(qre.contractors), true,  false),
      field("1e", "Total qualified research expenses", ?float_to_dollars(qre.total_qre),   true,  true),
      field("1f", "Basic research payments",           null,                               false, false),
    ];
    // Part II — Regular Credit / ASC
    let pct_txt = (credit.fixed_base_percentage * 100.0).toText() # "%";
    let excess  = qre.total_qre - credit.base_amount;
    let part_two : [TaxTypes.Form6765Field] = [
      field("2a", "Fixed-base percentage",   ?pct_txt,                                    true,  false),
      field("2b", "Gross receipts",          if (credit.gross_receipts > 0.0) ?float_to_dollars(credit.gross_receipts) else null, false, false),
      field("2c", "Base amount",             if (credit.base_amount > 0.0) ?float_to_dollars(credit.base_amount) else null, true, false),
      field("2d", "Excess qualified research expenses", ?float_to_dollars(if (excess > 0.0) excess else 0.0), true, false),
      field("2e", "Credit amount (20%)",     ?float_to_dollars(credit.computed_credit),   true,  true),
    ];
    // Part III — Summary
    let part_three : [TaxTypes.Form6765Field] = [
      field("3a", "Credit per form instructions",  ?float_to_dollars(credit.computed_credit), true,  true),
      field("3b", "Alternative minimum tax",        null,                                      false, false),
      field("3c", "Net credit",                     ?float_to_dollars(credit.computed_credit), true,  true),
    ];
    (part_one, part_two, part_three);
  };

  // ── generate_narrative ────────────────────────────────────────────────────

  public func generate_narrative(
    user_principal : Text,
    period_start : Text,
    period_end : Text,
    activity_count : Nat,
    eligible_hours : Float,
    total_qre : Float,
  ) : Text {
    "Research & Development Activities Narrative\n" #
    "Taxpayer: " # user_principal # "\n" #
    "Period: " # period_start # " to " # period_end # "\n\n" #
    "During the period, the taxpayer engaged in " # debug_show(activity_count) # " qualifying research " #
    "activities totaling " # debug_show(eligible_hours) # " eligible hours and $" # debug_show(total_qre) # " in qualified research expenditures (QREs). " #
    "All activities were evaluated against the four-part test under IRC §41: (1) permitted purpose, " #
    "(2) technological in nature, (3) elimination of uncertainty, and (4) process of experimentation. " #
    "Each qualifying activity involved systematic investigation or experimentation in the fields of " #
    "science, engineering, or computer science to discover information that would eliminate uncertainty. " #
    "\n\nNote: Connect an LLM endpoint via admin_set_llm_config for AI-enriched narrative generation.";
  };

  // ── generate_form_6765 (full) ─────────────────────────────────────────────

  public func generate_form_6765(
    user_principal : Text,
    period_start : Text,
    period_end : Text,
    computation : TaxTypes.CreditComputation,
    narrative : Text,
  ) : TaxTypes.Form6765Data {
    let id = user_principal # "-" # period_start;
    let part1 : [TaxTypes.Form6765Field] = [
      { field_id = "1a"; field_label = "Total wages paid for qualified services"; value = ?(debug_show(computation.qre_breakdown.wages)); is_auto_populated = true; is_required = true },
      { field_id = "1b"; field_label = "Cost of supplies used in qualified research"; value = ?(debug_show(computation.qre_breakdown.supplies)); is_auto_populated = true; is_required = true },
      { field_id = "1c"; field_label = "65% of contract research expenses"; value = ?(debug_show(computation.qre_breakdown.contractors * 0.65)); is_auto_populated = true; is_required = true },
      { field_id = "2"; field_label = "Total qualified research expenses (QREs)"; value = ?(debug_show(computation.qre_breakdown.total_qre)); is_auto_populated = true; is_required = true },
    ];
    let part2 : [TaxTypes.Form6765Field] = [
      { field_id = "8"; field_label = "Fixed-base percentage"; value = ?(debug_show(computation.fixed_base_percentage)); is_auto_populated = true; is_required = true },
      { field_id = "9"; field_label = "Average annual gross receipts"; value = ?(debug_show(computation.gross_receipts)); is_auto_populated = false; is_required = true },
      { field_id = "10"; field_label = "Base amount"; value = ?(debug_show(computation.base_amount)); is_auto_populated = true; is_required = true },
      { field_id = "11"; field_label = "Subtract line 10 from line 2"; value = ?(debug_show(computation.qre_breakdown.total_qre - computation.base_amount)); is_auto_populated = true; is_required = true },
    ];
    let part3 : [TaxTypes.Form6765Field] = [
      { field_id = "44"; field_label = "Current year research credit (20%)"; value = ?(debug_show(computation.computed_credit)); is_auto_populated = true; is_required = true },
    ];
    {
      id;
      user_principal;
      period_start;
      period_end;
      part_one_fields = part1;
      part_two_fields = part2;
      part_three_fields = part3;
      credit_computation = computation;
      narrative;
      generated_at = 0;
      status = #draft;
    };
  };
};
