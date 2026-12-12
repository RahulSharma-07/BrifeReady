import Groq from 'groq-sdk';

let client: Groq | null = null;

function getClient(): Groq {
  if (!client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY is not configured');
    client = new Groq({ apiKey });
  }
  return client;
}

/**
 * Active Groq production models as of December 2026.
 * Source: https://console.groq.com/docs/models
 *
 * Order: fastest/cheapest first so free-tier keys work first.
 */
const GROQ_MODELS = [
  'llama-3.1-8b-instant',   // 560 t/s â€” free tier, fastest
  'openai/gpt-oss-20b',     // 1000 t/s â€” paid but very fast
  'qwen/qwen3.8-27b',       // 450 t/s â€” paid
  'openai/gpt-oss-120b',    // 500 t/s â€” paid, highest quality
];

function isModelGone(msg: string): boolean {
  const lc = msg.toLowerCase();
  return (
    lc.includes('decommission') ||
    lc.includes('deprecated') ||
    lc.includes('not found') ||
    lc.includes('does not exist') ||
    lc.includes('model_decommissioned') ||
    lc.includes('model_not_found') ||
    lc.includes('invalid model') ||
    lc.includes('404') ||
    lc.includes('no longer supported') ||
    // Groq uses 400 for decommissioned models
    (lc.includes('400') && lc.includes('model'))
  );
}

export async function callGroq(systemPrompt: string, userPrompt: string): Promise<string> {
  const groq = getClient();
  let lastErr: unknown;

  for (const model of GROQ_MODELS) {
    try {
      console.log(`[Groq] Trying model: ${model}`);
      const completion = await groq.chat.completions.create({
        model,
        messages: [
          {
            role: 'system',
            content: systemPrompt + '\n\nIMPORTANT: Return ONLY valid JSON. No markdown, no code fences, no explanation. Start your response with { and end with }.',
          },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.1,
        max_tokens: 4096,
        // Note: response_format json_object requires the word "JSON" to appear in the prompt
        response_format: { type: 'json_object' },
      });
      const content = completion.choices[0]?.message?.content ?? '';
      if (content) {
        console.log(`[Groq] âœ“ Success with model: ${model}`);
        return content;
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[Groq] Model ${model} failed: ${msg.slice(0, 300)}`);
      lastErr = err;

      // Auth failure â€” stop immediately, no point trying other models
      if (msg.includes('401') || msg.includes('invalid_api_key') || msg.includes('authentication')) {
        throw new Error(`Groq authentication failed. Check your GROQ_API_KEY.`);
      }

      // Model gone or not on this plan â€” try next
      if (isModelGone(msg) || msg.includes('403') || msg.includes('subscription')) {
        continue;
      }

      // Rate limit â€” try next model
      if (msg.includes('rate_limit') || msg.includes('429') || msg.includes('quota')) {
        continue;
      }

      // Any other error â€” still try the next model
      continue;
    }
  }

  throw new Error(
    `All Groq models failed. Last error: ${
      lastErr instanceof Error ? lastErr.message.slice(0, 200) : String(lastErr)
    }`
  );
}

export function isGroqConfigured(): boolean {
  return !!(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim() !== '');
}
