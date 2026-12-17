import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai/provider';
import { SCOPE_SYSTEM_PROMPT, SCOPE_USER_PROMPT } from '@/lib/ai/prompts';
import { ScopeCheckResultSchema, ScopeCheckRequestSchema } from '@/lib/validation/schemas';
import { getActiveProvider } from '@/lib/ai/provider';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = ScopeCheckRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const provider = getActiveProvider();
    if (!provider) {
      return NextResponse.json(
        { error: 'No AI provider configured. Add GROQ_API_KEY or GEMINI_API_KEY to .env.local.', setup_required: true },
        { status: 503 }
      );
    }

    const { original_request, confirmed, unclear, vague_terms, deliverables } = parsed.data;

    // Build context for the AI — reuse existing analysis data
    const contextData = JSON.stringify({
      original_request,
      confirmed_requirements: confirmed ?? [],
      unclear_requirements: unclear ?? [],
      vague_terms: vague_terms ?? [],
      confirmed_deliverables: deliverables ?? [],
    }, null, 2);

    const rawResponse = await callAI(SCOPE_SYSTEM_PROMPT, SCOPE_USER_PROMPT(contextData));

    const cleaned = rawResponse
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: 'AI returned an unreadable response. Please try again.' },
        { status: 500 }
      );
    }

    // Repair summary counts if AI miscalculated
    const raw = parsedJson as Record<string, unknown>;
    if (raw && Array.isArray(raw.risks)) {
      const risks = raw.risks as Array<{ severity?: string }>;
      const h = risks.filter((r) => r.severity === 'high').length;
      const m = risks.filter((r) => r.severity === 'medium').length;
      const l = risks.filter((r) => r.severity === 'low').length;
      const hd = Array.isArray(raw.hiddenDeliverables) ? (raw.hiddenDeliverables as unknown[]).length : 0;
      raw.summary = { totalRisks: risks.length, high: h, medium: m, low: l, potentialAdditionalDeliverables: hd };
    }

    const validated = ScopeCheckResultSchema.safeParse(parsedJson);
    if (!validated.success) {
      console.error('[scope-check] Validation failed:', validated.error.errors);
      // Soft repair
      const repaired = {
        risks: Array.isArray(raw?.risks) ? raw.risks : [],
        hiddenDeliverables: Array.isArray(raw?.hiddenDeliverables) ? raw.hiddenDeliverables : [],
        summary: (raw?.summary as object) ?? { totalRisks: 0, high: 0, medium: 0, low: 0, potentialAdditionalDeliverables: 0 },
        overallAssessment: (raw?.overallAssessment as string) ?? 'Scope analysis complete.',
      };
      const revalidated = ScopeCheckResultSchema.safeParse(repaired);
      if (!revalidated.success) {
        return NextResponse.json({ error: 'Scope analysis failed. Please try again.' }, { status: 500 });
      }
      return NextResponse.json({ success: true, data: revalidated.data });
    }

    return NextResponse.json({ success: true, data: validated.data });
  } catch (err) {
    console.error('[scope-check] Error:', err);
    return NextResponse.json({ error: 'Scope check failed. Please try again.' }, { status: 500 });
  }
}
