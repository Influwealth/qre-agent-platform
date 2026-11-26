import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type EntityId = string;
export interface OrgMember {
    id: string;
    user_principal: string;
    org_id: string;
    role: string;
    team_id?: string;
    dept_id?: string;
    joined_at: bigint;
}
export interface AuditEntry {
    id: EntityId;
    action: string;
    timestamp: Timestamp;
    actor_principal: UserId;
    entity_id: EntityId;
    entity_type: string;
}
export interface QREBreakdown {
    supplies: number;
    contractors: number;
    total_qre: number;
    wages: number;
}
export interface ColorPalette {
    borderline: string;
    ineligible: string;
    primary: string;
    eligible: string;
}
export interface Team {
    id: string;
    updated_at: bigint;
    name: string;
    created_at: bigint;
    dept_id: string;
}
export interface CSVImportPreview {
    invalid_rows: bigint;
    warning_rows: bigint;
    rows: Array<CSVRowValidation>;
    import_id: string;
    total_rows: bigint;
    valid_rows: bigint;
}
export interface CSVColumnMapping {
    hours: string;
    supplies?: string;
    date?: string;
    tags?: string;
    program_id?: string;
    description: string;
    contractors?: string;
    wages?: string;
    project?: string;
}
export interface AdminSuggestion {
    notes: string;
    recommendation: Recommendation;
    confidence: bigint;
}
export interface AddRetroMessageInput {
    content: string;
    session_id: EntityId;
    role: string;
}
export type UserId = string;
export interface Department {
    id: string;
    updated_at: bigint;
    name: string;
    org_id: string;
    created_at: bigint;
}
export interface CSVRowValidation {
    status: CSVRowStatus;
    reasons: Array<string>;
    row_number: bigint;
    raw_data: string;
}
export interface CreateActivityInput {
    activity_type: ActivityType;
    title: string;
    tags: Array<string>;
    program_id?: EntityId;
    description: string;
    end_date?: string;
    start_date: string;
    hours_spent: number;
}
export interface RetroSession {
    id: EntityId;
    status: RetroSessionStatus;
    user_principal: UserId;
    updated_at: Timestamp;
    time_range_end: string;
    conversation: Array<ConversationEntry>;
    created_at: Timestamp;
    candidate_activities: Array<RDActivity>;
    time_range_start: string;
}
export interface Organization {
    id: string;
    updated_at: bigint;
    name: string;
    created_at: bigint;
    tenant_id?: string;
}
export interface UserProfile {
    updated_at: Timestamp;
    org_id?: string;
    role: Role;
    is_in_house_prep: boolean;
    created_at: Timestamp;
    email?: string;
    tenant_id?: string;
    principal_id: UserId;
}
export interface BillingMetadata {
    plan: string;
    billing_email?: string;
    seats: bigint;
}
export type Timestamp = bigint;
export interface Tenant {
    id: string;
    updated_at: bigint;
    billing_metadata: BillingMetadata;
    domain?: string;
    name: string;
    contact_email?: string;
    created_at: bigint;
    logo_url?: string;
    color_palette: ColorPalette;
}
export interface RNDProgram {
    id: EntityId;
    status: ProgramStatus;
    updated_at: Timestamp;
    name: string;
    description: string;
    created_at: Timestamp;
    irc_section: string;
}
export interface ConversationEntry {
    content: string;
    role: string;
    timestamp: Timestamp;
}
export interface CreditComputation {
    computed_credit: number;
    fixed_base_percentage: number;
    gross_receipts: number;
    qre_breakdown: QREBreakdown;
    base_amount: number;
}
export interface RiskFlag {
    description: string;
    severity: RiskSeverity;
}
export interface LLMAnalysisResult {
    is_mock: boolean;
    ai_call_timestamp: bigint;
    ai_risk_flags: Array<RiskFlag>;
    activity_id: string;
    ai_reasoning: string;
    ai_suggestions: Array<string>;
    ai_model_version: string;
}
export interface FourPartTestResult {
    elimination_of_uncertainty: boolean;
    permitted_purpose: boolean;
    notes: string;
    technological_in_nature: boolean;
    process_of_experimentation: boolean;
}
export interface Enrollment {
    id: EntityId;
    status: EnrollmentStatus;
    user_principal: UserId;
    program_id: EntityId;
    enrolled_at: Timestamp;
    reviewed_at?: Timestamp;
    reviewed_by?: UserId;
    review_notes?: string;
}
export interface XRSession {
    id: string;
    user_principal: string;
    data_scope: Array<string>;
    device_type: XRDeviceType;
    last_heartbeat: bigint;
    started_at: bigint;
}
export interface Report {
    id: EntityId;
    period_end: string;
    activity_ids: Array<EntityId>;
    generated_at: Timestamp;
    period_start: string;
    eligible_hours: number;
    scope: ReportScope;
    total_hours: number;
    breakdown_borderline: bigint;
    breakdown_ineligible: bigint;
    estimated_qre_value: number;
    breakdown_eligible: bigint;
}
export interface PatternInsight {
    id: string;
    related_activity_ids: Array<string>;
    user_principal: string;
    time_window_start: string;
    org_id?: string;
    description: string;
    pattern_type: PatternType;
    created_at: bigint;
    suggested_actions: Array<string>;
    time_window_end: string;
    confidence_score: number;
}
export interface MetricEntry {
    value: string;
    name: string;
}
export interface CreateRetroSessionInput {
    time_range_end: string;
    time_range_start: string;
}
export interface CreateExperimentInput {
    method: string;
    metrics: Array<MetricEntry>;
    linked_activity_id?: EntityId;
    program_id?: EntityId;
    hypothesis: string;
    results_summary: string;
    outcome: ExperimentOutcome;
}
export interface CreateActivityResult {
    activity: RDActivity;
    classification: ClassificationResult;
}
export interface Form6765Field {
    value?: string;
    is_required: boolean;
    field_label: string;
    is_auto_populated: boolean;
    field_id: string;
}
export interface Form6765Data {
    id: string;
    status: Form6765Status;
    user_principal: string;
    period_end: string;
    part_one_fields: Array<Form6765Field>;
    generated_at: bigint;
    period_start: string;
    part_two_fields: Array<Form6765Field>;
    narrative: string;
    credit_computation: CreditComputation;
    part_three_fields: Array<Form6765Field>;
}
export interface GlobalStats {
    total_programs: bigint;
    total_users: bigint;
    pending_enrollments: bigint;
    total_approved_hours: number;
    submitted_activities: bigint;
    global_qre_value: number;
}
export interface ClassificationResult {
    eligibility_label: EligibilityLabel;
    eligibility_score: number;
    quantum_adjusted_score: number;
    four_part_test: FourPartTestResult;
    suggested_tags: Array<string>;
    admin_suggestion: AdminSuggestion;
    agent_reasoning: string;
}
export interface CSVImportHistory {
    id: string;
    error_count: bigint;
    user_principal: string;
    imported_at: bigint;
    org_id?: string;
    row_count: bigint;
    file_name: string;
    success_count: bigint;
    linked_program_id?: string;
    import_status: CSVImportStatus;
    import_errors: Array<CSVRowValidation>;
}
export interface Experiment {
    id: EntityId;
    method: string;
    user_principal: UserId;
    updated_at: Timestamp;
    metrics: Array<MetricEntry>;
    linked_activity_id?: EntityId;
    program_id?: EntityId;
    hypothesis: string;
    created_at: Timestamp;
    results_summary: string;
    outcome: ExperimentOutcome;
}
export interface DeptQREReport {
    risk_flag_count: bigint;
    total_qre_value: number;
    eligible_hours: number;
    activity_count: bigint;
    dept_id: string;
    dept_name: string;
    total_hours: number;
}
export interface RDActivity {
    id: EntityId;
    department_id?: EntityId;
    status: ActivityStatus;
    activity_type: ActivityType;
    user_principal: UserId;
    title: string;
    updated_at: Timestamp;
    supplies?: number;
    content_hash: string;
    tags: Array<string>;
    program_id?: EntityId;
    team_id?: EntityId;
    description: string;
    contractors?: number;
    end_date?: string;
    eligibility_label: EligibilityLabel;
    created_at: Timestamp;
    ai_call_timestamp?: Timestamp;
    eligibility_score: number;
    ai_risk_flags: Array<{
        description: string;
        severity: string;
    }>;
    quantum_adjusted_score: number;
    start_date: string;
    ai_reasoning?: string;
    admin_notes?: string;
    agent_reasoning: string;
    wages?: number;
    hours_spent: number;
    ai_suggestions: Array<string>;
    ai_model_version?: string;
    four_part_test_result: FourPartTestResult;
}
export enum ActivityStatus {
    submitted = "submitted",
    approved = "approved",
    rejected = "rejected",
    draft = "draft"
}
export enum ActivityType {
    retroactive = "retroactive",
    ongoing = "ongoing"
}
export enum CSVImportStatus {
    completed = "completed",
    error = "error",
    processing = "processing",
    partial = "partial"
}
export enum CSVRowStatus {
    warning = "warning",
    valid = "valid",
    invalid = "invalid"
}
export enum EligibilityLabel {
    borderline = "borderline",
    ineligible = "ineligible",
    eligible = "eligible"
}
export enum EnrollmentStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum ExperimentOutcome {
    failure = "failure",
    inconclusive = "inconclusive",
    success = "success"
}
export enum Form6765Status {
    submitted = "submitted",
    draft = "draft",
    ready = "ready"
}
export enum PatternType {
    credential_gap = "credential_gap",
    hours_trend = "hours_trend",
    high_scrutiny = "high_scrutiny",
    vague_descriptions = "vague_descriptions",
    likely_missed = "likely_missed"
}
export enum ProgramStatus {
    active = "active",
    inactive = "inactive"
}
export enum Recommendation {
    reject = "reject",
    approve = "approve",
    more_info = "more_info"
}
export enum ReportScope {
    user = "user",
    global = "global"
}
export enum RetroSessionStatus {
    active = "active",
    completed = "completed"
}
export enum RiskSeverity {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum Role {
    admin = "admin",
    user = "user"
}
export enum XRDeviceType {
    other = "other",
    quest = "quest",
    hololens = "hololens",
    webxr = "webxr",
    vision_pro = "vision_pro"
}
export interface backendInterface {
    add_retro_message(input: AddRetroMessageInput): Promise<RetroSession>;
    admin_compute_credit(user_principal: UserId, period_start: string, period_end: string): Promise<CreditComputation>;
    admin_create_dept(org_id: EntityId, name: string): Promise<Department>;
    admin_create_org(name: string, tenant_id: string | null): Promise<Organization>;
    admin_create_program(name: string, description: string, irc_section: string | null): Promise<RNDProgram>;
    admin_create_team(dept_id: EntityId, name: string): Promise<Team>;
    admin_create_tenant(name: string, contact_email: string | null, plan: string, seats: bigint): Promise<Tenant>;
    admin_list_activities(user_principal_filter: UserId | null, status_filter: ActivityStatus | null, program_id_filter: EntityId | null): Promise<Array<RDActivity>>;
    admin_list_csv_imports(org_id: string | null): Promise<Array<CSVImportHistory>>;
    admin_list_enrollments(status_filter: EnrollmentStatus | null): Promise<Array<Enrollment>>;
    admin_list_insights(org_id: string | null): Promise<Array<PatternInsight>>;
    admin_list_tenants(): Promise<Array<Tenant>>;
    admin_list_users(): Promise<Array<UserProfile>>;
    admin_review_activity(id: EntityId, decision: ActivityStatus, notes: string | null): Promise<RDActivity>;
    admin_review_enrollment(id: EntityId, decision: EnrollmentStatus, notes: string | null): Promise<Enrollment>;
    admin_run_org_pattern_analysis(org_id: string): Promise<Array<PatternInsight>>;
    admin_set_llm_config(endpoint_url: string, api_key: string): Promise<void>;
    admin_set_user_role(target_principal: UserId, role: Role): Promise<UserProfile>;
    admin_update_tenant_theme(tenant_id: EntityId, palette: ColorPalette, logo_url: string | null): Promise<Tenant>;
    analyze_activity(activity_id: EntityId): Promise<LLMAnalysisResult>;
    complete_retro_session(session_id: EntityId): Promise<RetroSession>;
    confirm_csv_import(import_id: string, linked_program_id: EntityId | null): Promise<CSVImportHistory>;
    create_activity(input: CreateActivityInput): Promise<CreateActivityResult>;
    create_experiment(input: CreateExperimentInput): Promise<Experiment>;
    deregister_xr_session(session_id: string): Promise<boolean>;
    enroll_in_program(program_id: EntityId): Promise<Enrollment>;
    export_import_errors(import_id: EntityId): Promise<string>;
    export_report_csv(report_id: EntityId): Promise<string>;
    generate_form_6765(period_start: string, period_end: string): Promise<Form6765Data>;
    generate_global_report(period_start: string, period_end: string): Promise<Report>;
    generate_user_report(user_principal: UserId, period_start: string, period_end: string): Promise<Report>;
    get_active_xr_sessions(): Promise<Array<XRSession>>;
    get_audit_trail(entity_id: EntityId, limit: bigint): Promise<Array<AuditEntry>>;
    get_dept_qre_report(dept_id: EntityId): Promise<DeptQREReport>;
    get_form_6765(form_id: EntityId): Promise<Form6765Data | null>;
    get_global_stats(): Promise<GlobalStats>;
    get_llm_config(): Promise<{
        is_configured: boolean;
        endpoint_url: string;
    }>;
    get_my_profile(): Promise<UserProfile>;
    get_tenant(tenant_id: EntityId): Promise<Tenant | null>;
    join_org(org_id: EntityId, dept_id: EntityId | null, team_id: EntityId | null): Promise<OrgMember>;
    list_my_activities(status_filter: ActivityStatus | null, program_id_filter: EntityId | null): Promise<Array<RDActivity>>;
    list_my_csv_imports(): Promise<Array<CSVImportHistory>>;
    list_my_experiments(): Promise<Array<Experiment>>;
    list_my_forms(): Promise<Array<Form6765Data>>;
    list_my_insights(): Promise<Array<PatternInsight>>;
    list_my_org_membership(): Promise<Array<OrgMember>>;
    list_org_members(org_id: EntityId): Promise<Array<OrgMember>>;
    list_programs(): Promise<Array<RNDProgram>>;
    list_retro_sessions(): Promise<Array<RetroSession>>;
    mark_form_ready(form_id: EntityId): Promise<Form6765Data>;
    preview_csv_import(file_name: string, raw_csv: string, mapping: CSVColumnMapping): Promise<CSVImportPreview>;
    register_xr_session(device_type_str: string): Promise<string>;
    run_pattern_analysis(): Promise<Array<PatternInsight>>;
    start_retro_session(input: CreateRetroSessionInput): Promise<RetroSession>;
    update_experiment(id: EntityId, input: CreateExperimentInput): Promise<Experiment>;
    upsert_profile(email: string | null): Promise<UserProfile>;
    xr_heartbeat(session_id: string): Promise<boolean>;
}
