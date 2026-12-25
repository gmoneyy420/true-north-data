import { timingSafeEqual } from "node:crypto";

function bearerToken(request: Request): string {
  const header = request.headers.get("authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() ?? "";
}

function tokensMatch(provided: string, expected: string): boolean {
  const providedBytes = Buffer.from(provided);
  const expectedBytes = Buffer.from(expected);
  const size = Math.max(providedBytes.length, expectedBytes.length, 1);
  const left = Buffer.alloc(size);
  const right = Buffer.alloc(size);
  providedBytes.copy(left);
  expectedBytes.copy(right);
  return timingSafeEqual(left, right) && providedBytes.length === expectedBytes.length;
}

export function adminAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_TOKEN?.trim() ?? "";
  if (!expected) return false;
  const provided = bearerToken(request);
  if (!provided) return false;
  return tokensMatch(provided, expected);
}

export function unauthorized(): Response {
  return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
}
