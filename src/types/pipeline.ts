export type DealStage = 'Discovery' | 'Proposal' | 'Negotiation' | 'Commit';

export type PersonaRole =
  | 'Champion'
  | 'Economic Buyer'
  | 'Technical Evaluator'
  | 'Legal/InfoSec'
  | 'Procurement';

export type EngagementChannel = 'email' | 'meeting';
export type EngagementDirection = 'inbound' | 'outbound';

export type RiskFlagCode =
  | 'SINGLE_THREADED_CRITICAL'
  | 'NO_ECONOMIC_BUYER'
  | 'PAPER_PROCESS_BLINDSPOT'
  | 'GHOSTING_DETECTED';

export type RiskSeverity = 'Critical' | 'At Risk' | 'Healthy';

export interface Opportunity {
  opportunity_id: string;
  sales_agent: string;
  account: string;
  sector: string;
  product: string;
  deal_stage: DealStage;
  engage_date: string; // YYYY-MM-DD
  close_date: string; // YYYY-MM-DD
  close_value: number;
}

export interface EngagementLog {
  id: string;
  opportunity_id: string;
  timestamp: string; // ISO-8601
  channel: EngagementChannel;
  direction: EngagementDirection;
  contact_name: string;
  contact_title: string;
  persona_role: PersonaRole;
  snippet: string;
}

export interface RiskFlagDetail {
  code: RiskFlagCode;
  points: number;
  label: string;
  explanation: string;
}

export type PersonaCellCode = 'CH' | 'EB' | 'TE' | 'LP';

export type PersonaCellState = 'engaged' | 'missing' | 'critical_gap';

export interface PersonaCellCoverage {
  code: PersonaCellCode;
  label: string;
  state: PersonaCellState;
  contactName: string | null;
  contactTitle: string | null;
  daysSinceLastInbound: number | null;
  inboundCount: number;
  totalCount: number;
}

export interface RiskEvaluation {
  riskScore: number;
  severity: RiskSeverity;
  flags: RiskFlagDetail[];
  activeInboundPersonas: PersonaRole[];
  daysSinceLastInbound: number | null;
  consecutiveOutboundCount: number;
  personaCoverage: PersonaCellCoverage[];
}

export interface EvaluatedOpportunity {
  opportunity: Opportunity;
  logs: EngagementLog[];
  evaluation: RiskEvaluation;
}

export type KpiQuickFilter = 'all' | 'at_risk' | 'single_threaded' | 'ghosted';

export type SortOption = 'risk_desc' | 'value_desc';

