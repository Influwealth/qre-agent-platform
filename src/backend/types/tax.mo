import Debug "mo:core/Debug";
module {
  public type QREBreakdown = {
    wages : Float;
    supplies : Float;
    contractors : Float;
    total_qre : Float;
  };

  public type CreditComputation = {
    base_amount : Float;
    fixed_base_percentage : Float;
    gross_receipts : Float;
    computed_credit : Float;
    qre_breakdown : QREBreakdown;
  };

  public type Form6765Field = {
    field_id : Text;
    field_label : Text;
    value : ?Text;
    is_auto_populated : Bool;
    is_required : Bool;
  };

  public type Form6765Status = { #draft; #ready; #submitted };

  public type Form6765Data = {
    id : Text;
    user_principal : Text;
    period_start : Text;
    period_end : Text;
    part_one_fields : [Form6765Field];
    part_two_fields : [Form6765Field];
    part_three_fields : [Form6765Field];
    credit_computation : CreditComputation;
    narrative : Text;
    generated_at : Nat64;
    status : Form6765Status;
  };
};
