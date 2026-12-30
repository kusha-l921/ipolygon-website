export type Result<T> = { ok: true; value: T } | { ok: false; status: number; error: string };

/** Talks to the studio API and always comes back with an answer that can be shown. */
export async function request<T>(url: string, method = "GET", body?: unknown): Promise<Result<T>> {
  try {
    const response = await fetch(url, {
      method,
      cache: "no-store",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const value = await response.json().catch(() => null);
    if (response.ok && value) return { ok: true, value };
    return { ok: false, status: response.status, error: value?.error ?? "Something went wrong. Please try again." };
  } catch {
    return { ok: false, status: 0, error: "No connection. Your changes are still here, so please try again." };
  }
}
