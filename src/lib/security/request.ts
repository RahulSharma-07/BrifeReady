
import 'server-only';

export type JsonBodyResult =
  | { success: true; data: unknown }
  | { success: false; error: string; status: number };

export async function readJsonBody(
  request: Request,
  maxBytes = 1024 * 1024
): Promise<JsonBodyResult> {
  const contentLength = Number(request.headers.get('content-length') || 0);

  if (contentLength > maxBytes) {
    return {
      success: false,
      error: 'Request body too large. Maximum size is 1 MB.',
      status: 413,
    };
  }

  if (!request.body) {
    return {
      success: false,
      error: 'Invalid JSON request.',
      status: 400,
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalBytes += value.byteLength;

      if (totalBytes > maxBytes) {
        await reader.cancel();

        return {
          success: false,
          error: 'Request body too large. Maximum size is 1 MB.',
          status: 413,
        };
      }

      chunks.push(value);
    }

    const body = new Uint8Array(totalBytes);
    let offset = 0;

    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }

    const text = new TextDecoder('utf-8', { fatal: true }).decode(body);

    return {
      success: true,
      data: JSON.parse(text),
    };
  } catch {
    return {
      success: false,
      error: 'Invalid JSON request.',
      status: 400,
    };
  } finally {
    reader.releaseLock();
  }
}
