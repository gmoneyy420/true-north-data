const WINDOW_MS = 15 * 60 * 1000;
const buckets = new Map<string, number[]>();

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

export function tooMany(scope: string, key: string, max: number): boolean {
  const bucketKey = `${scope}:${key}`;
  const now = Date.now();
  const recent = (buckets.get(bucketKey) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= max) {
    buckets.set(bucketKey, recent);
    return true;
  }
  recent.push(now);
  buckets.set(bucketKey, recent);
  return false;
}
