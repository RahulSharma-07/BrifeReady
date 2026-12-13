import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai/provider';
import { BRIEF_SYSTEM_PROMPT, BRIEF_USER_PROMPT } from '@/lib/ai/prompts';
import { GenerateBriefRequestSchema } from '@/lib/validation/schemas';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/supabase/auth';
import { isSupabaseConfigured } from '@/lib/supabase/server';
import { readJsonBody } from '@/lib/security/request';
import { aiRateLimit } from '@/lib/security/rateLimit';

const ProjectBriefSchema = z.object({
  project_title: z.string(),
  project_overview: z.string(),
  project_objectives: z.array(z.string()),
  confirmed_scope: z.array(z.string()),
  deliverables: z.array(z.string()),
  features: z.array(z.string()),
  constraints: z.array(z.string()),
  timeline: z.string(),
  responsibilities: z.array(z.string()),
  acceptance_criteria: z.array(z.string()),
  open_decisions: z.array(z.string()),
});

export async function POST(request: NextRequest) {
  try {
        if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: 'Database not configured.' },
        { status: 503 }
      );
    }

    const auth = await getAuthenticatedUser();

    if (!auth) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }
    const { success } = await aiRateLimit.limit(auth.user.id);

if (!success) {
  return NextResponse.json(
    { error: 'Too many requests. Please try again in a minute.' },
    { status: 429 }
  );
}
    const result = await readJsonBody(request);

if (!result.success) {
  return NextResponse.json(
    { error: result.error },
    { status: result.status }
  );
}

const body = result.data;
    const parsed = GenerateBriefRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const { analysis, original_request } = parsed.data;
    const analysisJson = JSON.stringify(analysis, null, 2);

    const rawResponse = await callAI(
      BRIEF_SYSTEM_PROMPT,
      BRIEF_USER_PROMPT(analysisJson, original_request)
    );

    let parsedJson: unknown;
    try {
      const cleaned = rawResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedJson = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { error: 'AI returned an invalid response. Please try again.' },
        { status: 500 }
      );
    }

    const validated = ProjectBriefSchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json(
        { error: 'Brief generation failed. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: validated.data });
  } catch (err) {
    console.error('[generate-brief] Error:', err);
    return NextResponse.json(
      { error: 'Failed to generate project brief. Please try again.' },
      { status: 500 }
    );
  }
}
