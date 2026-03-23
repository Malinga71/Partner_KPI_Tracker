// ============================================================
// Partner KPI Tracker - Data Configuration
// ============================================================
// Update this file with actual data from the spreadsheet.
// Each partner has KPIs across multiple categories.
// ============================================================

const KPI_CONFIG = {
  // Reporting period
  period: "Q1 2026 (Jan - Mar)",
  lastUpdated: "2026-03-23",

  // KPI Categories and their weights
  categories: [
    { id: "sales", name: "Sales & Revenue", weight: 25, icon: "💰" },
    { id: "delivery", name: "Project Delivery", weight: 20, icon: "📦" },
    { id: "quality", name: "Quality & Compliance", weight: 20, icon: "✅" },
    { id: "client", name: "Client Satisfaction", weight: 15, icon: "🤝" },
    { id: "team", name: "Team & Leadership", weight: 10, icon: "👥" },
    { id: "innovation", name: "Innovation & Growth", weight: 10, icon: "🚀" },
  ],

  // Rating scale
  ratingScale: {
    1: { label: "Below Expectations", color: "#ef4444" },
    2: { label: "Needs Improvement", color: "#f97316" },
    3: { label: "Meets Expectations", color: "#eab308" },
    4: { label: "Exceeds Expectations", color: "#22c55e" },
    5: { label: "Outstanding", color: "#10b981" },
  },
};

// ============================================================
// KPI Definitions per Category
// ============================================================
const KPI_DEFINITIONS = {
  sales: [
    { id: "revenue_target", name: "Revenue vs Target (%)", unit: "%", target: 100 },
    { id: "new_clients", name: "New Clients Acquired", unit: "count", target: 5 },
    { id: "pipeline_value", name: "Pipeline Value (LKR M)", unit: "LKR M", target: 50 },
    { id: "conversion_rate", name: "Conversion Rate (%)", unit: "%", target: 30 },
  ],
  delivery: [
    { id: "on_time", name: "On-Time Delivery (%)", unit: "%", target: 95 },
    { id: "budget_adherence", name: "Budget Adherence (%)", unit: "%", target: 100 },
    { id: "milestones_met", name: "Milestones Completed", unit: "count", target: 12 },
    { id: "scope_changes", name: "Scope Change Requests", unit: "count", target: 2 },
  ],
  quality: [
    { id: "defect_rate", name: "Defect Rate (%)", unit: "%", target: 2 },
    { id: "code_review", name: "Code Review Score", unit: "/5", target: 4.5 },
    { id: "compliance", name: "Compliance Score (%)", unit: "%", target: 100 },
    { id: "sla_adherence", name: "SLA Adherence (%)", unit: "%", target: 98 },
  ],
  client: [
    { id: "csat_score", name: "CSAT Score", unit: "/5", target: 4.5 },
    { id: "nps", name: "Net Promoter Score", unit: "score", target: 70 },
    { id: "response_time", name: "Avg Response Time (hrs)", unit: "hrs", target: 4 },
    { id: "retention_rate", name: "Client Retention (%)", unit: "%", target: 95 },
  ],
  team: [
    { id: "team_satisfaction", name: "Team Satisfaction", unit: "/5", target: 4.0 },
    { id: "mentoring", name: "Mentoring Sessions", unit: "count", target: 8 },
    { id: "training_hours", name: "Training Hours", unit: "hrs", target: 20 },
    { id: "attrition_rate", name: "Team Attrition (%)", unit: "%", target: 5 },
  ],
  innovation: [
    { id: "initiatives", name: "Innovation Initiatives", unit: "count", target: 3 },
    { id: "process_improvements", name: "Process Improvements", unit: "count", target: 4 },
    { id: "certifications", name: "Certifications Obtained", unit: "count", target: 2 },
    { id: "knowledge_sharing", name: "Knowledge Sharing Sessions", unit: "count", target: 6 },
  ],
};

// ============================================================
// Partner Data
// ============================================================
const PARTNERS = [
  {
    id: "dushy",
    name: "Dushy",
    fullName: "Dushy",
    role: "Partner",
    avatar: "D",
    color: "#6366f1",
  },
  {
    id: "gyan",
    name: "Gyan",
    fullName: "Gyan",
    role: "Partner",
    avatar: "G",
    color: "#8b5cf6",
  },
  {
    id: "harith",
    name: "Harith",
    fullName: "Harith",
    role: "Partner",
    avatar: "H",
    color: "#ec4899",
  },
  {
    id: "malinga",
    name: "Malinga",
    fullName: "Malinga",
    role: "Partner",
    avatar: "M",
    color: "#f59e0b",
  },
  {
    id: "nimali",
    name: "Nimali",
    fullName: "Nimali",
    role: "Partner",
    avatar: "N",
    color: "#10b981",
  },
  {
    id: "suranjith",
    name: "Suranjith",
    fullName: "Suranjith",
    role: "Partner",
    avatar: "S",
    color: "#3b82f6",
  },
];

// ============================================================
// KPI Actuals - Update these values from spreadsheet
// Format: { [partnerId]: { [kpiId]: actual_value } }
// ============================================================
const KPI_ACTUALS = {
  dushy: {
    // Sales & Revenue
    revenue_target: 112,
    new_clients: 6,
    pipeline_value: 58,
    conversion_rate: 35,
    // Project Delivery
    on_time: 92,
    budget_adherence: 97,
    milestones_met: 11,
    scope_changes: 3,
    // Quality & Compliance
    defect_rate: 1.8,
    code_review: 4.2,
    compliance: 98,
    sla_adherence: 97,
    // Client Satisfaction
    csat_score: 4.3,
    nps: 68,
    response_time: 3.5,
    retention_rate: 96,
    // Team & Leadership
    team_satisfaction: 4.1,
    mentoring: 10,
    training_hours: 22,
    attrition_rate: 4,
    // Innovation & Growth
    initiatives: 3,
    process_improvements: 5,
    certifications: 2,
    knowledge_sharing: 7,
  },
  gyan: {
    revenue_target: 105,
    new_clients: 4,
    pipeline_value: 45,
    conversion_rate: 28,
    on_time: 96,
    budget_adherence: 102,
    milestones_met: 12,
    scope_changes: 1,
    defect_rate: 1.2,
    code_review: 4.6,
    compliance: 100,
    sla_adherence: 99,
    csat_score: 4.6,
    nps: 75,
    response_time: 2.8,
    retention_rate: 98,
    team_satisfaction: 4.4,
    mentoring: 9,
    training_hours: 25,
    attrition_rate: 2,
    initiatives: 4,
    process_improvements: 6,
    certifications: 3,
    knowledge_sharing: 8,
  },
  harith: {
    revenue_target: 98,
    new_clients: 5,
    pipeline_value: 52,
    conversion_rate: 32,
    on_time: 94,
    budget_adherence: 99,
    milestones_met: 11,
    scope_changes: 2,
    defect_rate: 2.1,
    code_review: 4.0,
    compliance: 97,
    sla_adherence: 96,
    csat_score: 4.1,
    nps: 62,
    response_time: 4.2,
    retention_rate: 94,
    team_satisfaction: 3.9,
    mentoring: 7,
    training_hours: 18,
    attrition_rate: 6,
    initiatives: 2,
    process_improvements: 3,
    certifications: 1,
    knowledge_sharing: 5,
  },
  malinga: {
    revenue_target: 118,
    new_clients: 7,
    pipeline_value: 65,
    conversion_rate: 38,
    on_time: 97,
    budget_adherence: 101,
    milestones_met: 13,
    scope_changes: 1,
    defect_rate: 1.0,
    code_review: 4.7,
    compliance: 100,
    sla_adherence: 99,
    csat_score: 4.7,
    nps: 78,
    response_time: 2.5,
    retention_rate: 99,
    team_satisfaction: 4.5,
    mentoring: 12,
    training_hours: 28,
    attrition_rate: 2,
    initiatives: 5,
    process_improvements: 7,
    certifications: 3,
    knowledge_sharing: 10,
  },
  nimali: {
    revenue_target: 108,
    new_clients: 5,
    pipeline_value: 55,
    conversion_rate: 33,
    on_time: 95,
    budget_adherence: 100,
    milestones_met: 12,
    scope_changes: 2,
    defect_rate: 1.5,
    code_review: 4.4,
    compliance: 99,
    sla_adherence: 98,
    csat_score: 4.5,
    nps: 72,
    response_time: 3.0,
    retention_rate: 97,
    team_satisfaction: 4.3,
    mentoring: 10,
    training_hours: 24,
    attrition_rate: 3,
    initiatives: 3,
    process_improvements: 5,
    certifications: 2,
    knowledge_sharing: 7,
  },
  suranjith: {
    revenue_target: 95,
    new_clients: 3,
    pipeline_value: 40,
    conversion_rate: 25,
    on_time: 90,
    budget_adherence: 95,
    milestones_met: 10,
    scope_changes: 4,
    defect_rate: 2.5,
    code_review: 3.8,
    compliance: 96,
    sla_adherence: 95,
    csat_score: 3.9,
    nps: 58,
    response_time: 5.0,
    retention_rate: 92,
    team_satisfaction: 3.7,
    mentoring: 6,
    training_hours: 15,
    attrition_rate: 8,
    initiatives: 2,
    process_improvements: 2,
    certifications: 1,
    knowledge_sharing: 4,
  },
};

// ============================================================
// Monthly Trend Data (Jan, Feb, Mar 2026)
// ============================================================
const MONTHLY_TRENDS = {
  dushy: {
    revenue_target: [102, 108, 112],
    on_time: [88, 90, 92],
    csat_score: [4.0, 4.2, 4.3],
    defect_rate: [2.5, 2.1, 1.8],
  },
  gyan: {
    revenue_target: [98, 102, 105],
    on_time: [94, 95, 96],
    csat_score: [4.4, 4.5, 4.6],
    defect_rate: [1.5, 1.3, 1.2],
  },
  harith: {
    revenue_target: [90, 95, 98],
    on_time: [91, 93, 94],
    csat_score: [3.8, 4.0, 4.1],
    defect_rate: [2.8, 2.4, 2.1],
  },
  malinga: {
    revenue_target: [108, 114, 118],
    on_time: [95, 96, 97],
    csat_score: [4.5, 4.6, 4.7],
    defect_rate: [1.4, 1.2, 1.0],
  },
  nimali: {
    revenue_target: [100, 105, 108],
    on_time: [93, 94, 95],
    csat_score: [4.3, 4.4, 4.5],
    defect_rate: [1.9, 1.7, 1.5],
  },
  suranjith: {
    revenue_target: [88, 92, 95],
    on_time: [86, 88, 90],
    csat_score: [3.6, 3.8, 3.9],
    defect_rate: [3.0, 2.8, 2.5],
  },
};

const MONTHS = ["Jan", "Feb", "Mar"];
