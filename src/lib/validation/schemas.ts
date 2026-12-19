import { z } from 'zod';

export const ConfirmedRequirementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  source_phrase: z.string().min(1),
  category: z.string().min(1),
});

export const UnclearRequirementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  source_phrase: z.string().min(1),
  why_unclear: z.string().min(1),
  decision_needed: z.string().min(1),
  impact: z.string().min(1),
});

export const MissingInformationSchema = z.object({
  id: z.string(),
  decision: z.string().min(1),
  why_it_matters: z.string().min(1),
  impact: z.string().min(1),
  suggested_question: z.string().min(1),
});

export const VagueTermSchema = z.object({
  term: z.string().min(1),
  source_phrase: z.string().min(1),
  reason: z.string().min(1),
  suggested_clarification: z.string().optional(),
  clarification: z.string().optional(),
  suggestion: z.string().optional(),
}).transform((v) => ({
  term: v.term,
  source_phrase: v.source_phrase,
  reason: v.reason,
  suggested_clarification: v.suggested_clarification ?? v.clarification ?? v.suggestion ?? 'Clarify the specific meaning.',
}));

export const ContradictionSchema = z.object({
  id: z.string(),
  statement_a: z.string().min(1),
  statement_b: z.string().min(1),
  source_phrase_a: z.string().min(1),
  source_phrase_b: z.string().min(1),
  why_conflict: z.string().min(1),
  suggested_question: z.string().min(1),
});

export const DeliverableSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(['confirmed', 'to_be_confirmed']),
  related_requirement_ids: z.array(z.string()),
});

export const ClientQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(1),
  priority: z.enum(['high', 'medium', 'low']),
  related_item_id: z.string(),
  related_item_type: z.enum(['unclear', 'missing', 'vague']),
});

export const AnalysisResultSchema = z.object({
  summary: z.string().min(1),
  confirmed: z.array(ConfirmedRequirementSchema),
  unclear: z.array(UnclearRequirementSchema),
  missing: z.array(MissingInformationSchema),
  vague_terms: z.array(VagueTermSchema),
  contradictions: z.array(ContradictionSchema),
  deliverables: z.array(DeliverableSchema),
  client_questions: z.array(ClientQuestionSchema),
});

export type AnalysisResultSchemaType = z.infer<typeof AnalysisResultSchema>;

export const AnalyzeRequestSchema = z.object({
  original_request: z
    .string()
    .min(10, 'Request must be at least 10 characters')
    .max(5000, 'Request must be under 5000 characters'),
});

export const GenerateBriefRequestSchema = z.object({
  analysis: AnalysisResultSchema,
  original_request: z.string().min(1),
});

export const GenerateQuestionsRequestSchema = z.object({
  confirmed: z.array(ConfirmedRequirementSchema).optional(),
  unclear: z.array(UnclearRequirementSchema),
  missing: z.array(MissingInformationSchema),
  vague_terms: z.array(VagueTermSchema),
  deliverables: z.array(DeliverableSchema).optional(),
  original_request: z.string().min(1),
});

// ── Scope Boundary Checker ──────────────────────────────────────────────────
export const ScopeRiskSchema = z.object({
  id: z.string(),
  phrase: z.string().min(1),
  sourceQuote: z.string().min(1),
  category: z.enum([
    'undefined_timeline',
    'unlimited_revisions',
    'open_ended_requirement',
    'scope_expansion',
    'hidden_deliverable_trigger',
    'unclear_responsibility',
  ]),
  severity: z.enum(['high', 'medium', 'low']),
  explanation: z.string().min(1),
  recommendedBoundary: z.string().min(1),
  clientQuestion: z.string().min(1),
});

export const HiddenDeliverableSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  reason: z.string().min(1),
  status: z.literal('to_be_confirmed'),
  relatedPhrase: z.string().optional(),
});

export const ScopeCheckResultSchema = z.object({
  risks: z.array(ScopeRiskSchema),
  hiddenDeliverables: z.array(HiddenDeliverableSchema),
  summary: z.object({
    totalRisks: z.number(),
    high: z.number(),
    medium: z.number(),
    low: z.number(),
    potentialAdditionalDeliverables: z.number(),
  }),
  overallAssessment: z.string(),
});

export const ScopeCheckRequestSchema = z.object({
  original_request: z.string().min(10).max(5000),
  confirmed: z.array(z.any()).optional(),
  unclear: z.array(z.any()).optional(),
  vague_terms: z.array(z.any()).optional(),
  deliverables: z.array(z.any()).optional(),
});
