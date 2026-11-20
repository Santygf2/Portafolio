type Bucket = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 3;

/**
 * In-memory limiter. It is intentionally simple: on Vercel each serverless
 * instance has its own memory, so this slows casual abuse but is not a
 * distributed rate limiter. A shared store would be the next step.
 */
const buckets = new Map<string, Bucket>();

export type RateLimitResult =
  | { allowed: true; retryAfter: 0 }
  | { allowed: false; retryAfter: number };

export function checkRateLimit(key: string): RateLimitResult {
  const now = Date.now();

  for (const [bucketKey, bucket] of buckets) {
    if (bucket.resetAt <= now) {
      buckets.delete(bucketKey);
    }
  }

  const existing = buckets.get(key);

  if (!existing) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (existing.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}
