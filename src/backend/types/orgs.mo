import Debug "mo:core/Debug";
module {
  public type Organization = {
    id : Text;
    tenant_id : ?Text;
    name : Text;
    created_at : Nat64;
    updated_at : Nat64;
  };

  public type Department = {
    id : Text;
    org_id : Text;
    name : Text;
    created_at : Nat64;
    updated_at : Nat64;
  };

  public type Team = {
    id : Text;
    dept_id : Text;
    name : Text;
    created_at : Nat64;
    updated_at : Nat64;
  };

  public type OrgMember = {
    id : Text;
    user_principal : Text;
    team_id : ?Text;
    dept_id : ?Text;
    org_id : Text;
    role : Text;
    joined_at : Nat64;
  };

  public type DeptQREReport = {
    dept_id : Text;
    dept_name : Text;
    total_hours : Float;
    eligible_hours : Float;
    total_qre_value : Float;
    activity_count : Nat;
    risk_flag_count : Nat;
  };
};
