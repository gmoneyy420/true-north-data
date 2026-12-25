export function notifyOrderWebhook(payload: Record<string, unknown>): void {
  const url = process.env.ORDER_WEBHOOK_URL?.trim() ?? "";
  if (!url) return;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;

  void fetch(parsed, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5000),
  }).catch(() => undefined);
}
