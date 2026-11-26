import OrgTypes "../types/orgs";
import ActivityTypes "../types/activities";
module {
  // Create a new Organization.
  public func create_org(id : Text, tenant_id : ?Text, name : Text, now : Nat64) : OrgTypes.Organization {
    { id; tenant_id; name; created_at = now; updated_at = now };
  };

  // Create a new Department within an org.
  public func create_dept(id : Text, org_id : Text, name : Text, now : Nat64) : OrgTypes.Department {
    { id; org_id; name; created_at = now; updated_at = now };
  };

  // Create a new Team within a dept.
  public func create_team(id : Text, dept_id : Text, name : Text, now : Nat64) : OrgTypes.Team {
    { id; dept_id; name; created_at = now; updated_at = now };
  };

  // Add a member to an org/dept/team.
  public func add_member(
    id : Text,
    user_principal : Text,
    org_id : Text,
    dept_id : ?Text,
    team_id : ?Text,
    role : Text,
    now : Nat64,
  ) : OrgTypes.OrgMember {
    { id; user_principal; org_id; dept_id; team_id; role; joined_at = now };
  };

  // Produce a department-level QRE report.
  public func dept_qre_report(
    dept_id : Text,
    dept_name : Text,
    activities : [ActivityTypes.RDActivity],
  ) : OrgTypes.DeptQREReport {
    var total_hours : Float = 0.0;
    var eligible_hours : Float = 0.0;
    var activity_count : Nat = 0;
    var risk_flag_count : Nat = 0;

    for (a in activities.vals()) {
      if (a.department_id == ?dept_id) {
        activity_count += 1;
        total_hours += a.hours_spent;
        if (a.eligibility_label == #eligible) {
          eligible_hours += a.hours_spent;
        };
        if (a.ai_risk_flags.size() > 0) {
          risk_flag_count += 1;
        };
      };
    };

    {
      dept_id;
      dept_name;
      total_hours;
      eligible_hours;
      total_qre_value = eligible_hours * 150.0;
      activity_count;
      risk_flag_count;
    };
  };
};
