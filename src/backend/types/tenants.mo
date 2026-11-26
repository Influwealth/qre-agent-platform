import Debug "mo:core/Debug";
module {
  public type ColorPalette = {
    primary : Text;
    eligible : Text;
    borderline : Text;
    ineligible : Text;
  };

  public type BillingMetadata = {
    plan : Text;
    seats : Nat;
    billing_email : ?Text;
  };

  public type Tenant = {
    id : Text;
    name : Text;
    logo_url : ?Text;
    color_palette : ColorPalette;
    domain : ?Text;
    contact_email : ?Text;
    billing_metadata : BillingMetadata;
    created_at : Nat64;
    updated_at : Nat64;
  };
};
