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
 * Groq's fastest models for structured JSON output:
 *   - llama-3.3-70b-versatile  (best quality)
 *   - llama3-8b-8192            (fastest / lowest latency)
 * We default to llama-3.3-70b-versatile and fall back to llama3-8b-8192.
 */
// Models in preference order — first available will be used
const GROQ_MODELS = [
  'llama-3.3-70b-versatile',
  'llama3-70b-8192',
  'llama3-8b-8192',
  'mixtral-8x7b-32768',
];

export async function callGroq(systemPrompt: string, userPrompt: string): Promise<string> {
  const groq = getClient();

  let lastErr: unknown;
  for (const model of GROQ_MODELS) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.1,
        max_tokens: 4096,
        response_format: { type: 'json_object' },
      });
      const content = completion.choices[0]?.message?.content ?? '';
      if (content) return content;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[Groq] Model ${model} failed: ${msg}`);
      lastErr = err;
      // If it's a model-not-found / deactivated error, try the next model
      if (msg.includes('deactivated') || msg.includes('not found') || msg.includes('404') || msg.includes('model')) {
        continue;
      }
      // For rate limit or auth errors, fail fast
      throw err;
    }
  }
  throw lastErr ?? new Error('All Groq models failed');
}

export function isGroqConfigured(): boolean {
  return !!(process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== '');
}
