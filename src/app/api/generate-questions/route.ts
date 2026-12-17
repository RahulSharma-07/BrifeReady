import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai/provider';
import { QUESTIONS_SYSTEM_PROMPT, QUESTIONS_USER_PROMPT } from '@/lib/ai/prompts';
import { GenerateQuestionsRequestSchema } from '@/lib/validation/schemas';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/supabase/auth';
import { isSupabaseConfigured } from '@/lib/supabase/server';
import { readJsonBody } from '@/lib/security/request';
import { aiRateLimit } from '@/lib/security/rateLimit';

const QuestionsArraySchema = z.array(
  z.object({
    id: z.string(),
    question: z.string(),
    priority: z.enum(['high', 'medium', 'low']),
    related_item_id: z.string(),
    related_item_type: z.enum(['unclear', 'missing', 'vague']),
  })
);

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
    const parsed = GenerateQuestionsRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const { unclear, missing, vague_terms, original_request } = parsed.data;

    const dataStr = JSON.stringify({ unclear, missing, vague_terms, original_request }, null, 2);
    const rawResponse = await callAI(QUESTIONS_SYSTEM_PROMPT, QUESTIONS_USER_PROMPT(dataStr));

    let parsedJson: unknown;
    try {
      const cleaned = rawResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedJson = JSON.parse(cleaned);
      // Handle both array and {questions: [...]} shapes
      if (!Array.isArray(parsedJson) && typeof parsedJson === 'object' && parsedJson !== null) {
        const obj = parsedJson as Record<string, unknown>;
        if (Array.isArray(obj.questions)) parsedJson = obj.questions;
        else if (Array.isArray(obj.client_questions)) parsedJson = obj.client_questions;
      }
    } catch {
      return NextResponse.json(
        { error: 'AI returned an invalid response. Please try again.' },
        { status: 500 }
      );
    }

    const validated = QuestionsArraySchema.safeParse(parsedJson);
    if (!validated.success) {
      return NextResponse.json(
        { error: 'Question generation failed. Please try again.' },
        { status: 500 }
      );
    }

    const priorityOrder: Record<'high' | 'medium' | 'low', number> = {
  high: 0,
  medium: 1,
  low: 2,
};

const sortedQuestions = [...validated.data].sort(
  (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
);

return NextResponse.json({ success: true, data: sortedQuestions });
  } catch (err) {
    console.error('[generate-questions] Error:', err);
    return NextResponse.json(
      { error: 'Failed to generate questions. Please try again.' },
      { status: 500 }
    );
  }
}
