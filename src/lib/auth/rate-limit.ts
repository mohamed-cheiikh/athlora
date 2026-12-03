import "server-only";

type Entry = { count: number; firstAttempt: number; blockedUntil: number };

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const BLOCK_MS = 15 * 60 * 1000;

// Best-effort in-memory store. Scoped to a single Function instance on Fluid
// Compute — enough to slow down naive brute force. For hardened multi-instance
// protection, back this with Upstash Redis or a dedicated attempts table.
const attempts = new Map<string, Entry>();

export function isBlocked(key: string): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry) return false;
  if (entry.blockedUntil > now) return true;
  if (now - entry.firstAttempt > WINDOW_MS) {
    attempts.delete(key);
  }
  return false;
}

export function recordFailure(key: string): void {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || now - entry.firstAttempt > WINDOW_MS) {
    attempts.set(key, { count: 1, firstAttempt: now, blockedUntil: 0 });
    return;
  }

  entry.count += 1;
  if (entry.count >= MAX_ATTEMPTS) {
    entry.blockedUntil = now + BLOCK_MS;
  }
}

export function recordSuccess(key: string): void {
  attempts.delete(key);
}
