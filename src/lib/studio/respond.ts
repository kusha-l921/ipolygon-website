import "server-only";

export const MAX_BYTES = 512 * 1024;

/** Studio answers are never stored by a browser or a CDN. */
export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Reads a JSON body and stops as soon as it is over the limit, whatever size the sender claimed. */
export async function readBody(request: Request, limit = MAX_BYTES): Promise<{ body: unknown } | { refusal: Response }> {
  const tooBig = () => ({ refusal: json({ error: `That is too large to save. The limit is ${limit / 1024} KB.` }, 413) });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return { refusal: json({ error: "Send JSON." }, 415) };
  if (Number(request.headers.get("content-length")) > limit) return tooBig();

  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return tooBig();
    }
    chunks.push(value);
  }
  try {
    return { body: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return { refusal: json({ error: "That is not valid JSON." }, 400) };
  }
}
