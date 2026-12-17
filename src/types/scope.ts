export type RiskSeverity = 'high' | 'medium' | 'low';

export type RiskCategory =
  | 'undefined_timeline'
  | 'unlimited_revisions'
  | 'open_ended_requirement'
  | 'scope_expansion'
  | 'hidden_deliverable_trigger'
  | 'unclear_responsibility';

export interface ScopeRisk {
  id: string;
  phrase: string;
  sourceQuote: string;
  category: RiskCategory;
  severity: RiskSeverity;
  explanation: string;
  recommendedBoundary: string;
  clientQuestion: string;
}

export interface HiddenDeliverable {
  id: string;
  name: string;
  reason: string;
  status: 'to_be_confirmed';
  relatedPhrase?: string;
}

export interface ScopeCheckSummary {
  totalRisks: number;
  high: number;
  medium: number;
  low: number;
  potentialAdditionalDeliverables: number;
}

export interface ScopeCheckResult {
  risks: ScopeRisk[];
  hiddenDeliverables: HiddenDeliverable[];
  summary: ScopeCheckSummary;
  overallAssessment: string;
}

export interface ScopeCheckResponse {
  success: boolean;
  data?: ScopeCheckResult;
  error?: string;
}
