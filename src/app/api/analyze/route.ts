import { NextRequest, NextResponse } from 'next/server';
import { callAI, getActiveProvider } from '@/lib/ai/provider';
import { ANALYSIS_SYSTEM_PROMPT, ANALYSIS_USER_PROMPT } from '@/lib/ai/prompts';
import { AnalysisResultSchema, AnalyzeRequestSchema } from '@/lib/validation/schemas';
import { verifySourcePhrase } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = AnalyzeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Invalid request' },
        { status: 400 }
      );
    }

    const { original_request } = parsed.data;

    const provider = getActiveProvider();
    if (!provider) {
      return NextResponse.json(
        {
          error:
            'AI provider not configured. Please add your GEMINI_API_KEY to the environment variables. See .env.example for setup instructions.',
          setup_required: true,
        },
        { status: 503 }
      );
    }

    const rawResponse = await callAI(
      ANALYSIS_SYSTEM_PROMPT,
      ANALYSIS_USER_PROMPT(original_request)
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

    const validated = AnalysisResultSchema.safeParse(parsedJson);
    if (!validated.success) {
      console.error('[analyze] Validation failed:', validated.error.errors);
      return NextResponse.json(
        { error: 'AI response did not match the expected structure. Please try again.' },
        { status: 500 }
      );
    }

    const result = validated.data;

    // Verify source phrases exist in original text
    result.confirmed = result.confirmed.map((item) => ({
      ...item,
      source_verified: verifySourcePhrase(original_request, item.source_phrase),
    }));

    result.unclear = result.unclear.map((item) => ({
      ...item,
      source_verified: verifySourcePhrase(original_request, item.source_phrase),
    }));

    return NextResponse.json({
      success: true,
      data: result,
      original_request,
      provider,
    });
  } catch (err: unknown) {
    console.error('[analyze] Error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';

    if (message.includes('API_KEY') || message.includes('not configured')) {
      return NextResponse.json(
        { error: 'AI provider not configured. ' + message, setup_required: true },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: 'Something went wrong while analyzing your request. Please try again.' },
      { status: 500 }
    );
  }
}
