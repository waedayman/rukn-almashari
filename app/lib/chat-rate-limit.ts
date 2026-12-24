import { createHash } from "node:crypto";
import type { RateLimitResult } from "./chat-handler";

const WINDOW_SECONDS = 60;
const MAX_REQUESTS_PER_WINDOW = 12;
const localCounters = new Map<string, { count: number; resetAt: number }>();

const incrementScript = [
  "local count = redis.call('INCR', KEYS[1])",
  "if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end",
  "return count",
].join("\n");

function getClientAddress(request: Request) {
  const address =
    request.headers.get("x-real-ip") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ??
    "unknown";
  return createHash("sha256").update(address).digest("hex").slice(0, 32);
}

function isServerlessRuntime() {
  return Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.NETLIFY,
  );
}

export function isRateLimitConfigured() {
  const hasUrl = Boolean(process.env.UPSTASH_REDIS_REST_URL);
  const hasToken = Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);
  if (hasUrl || hasToken) return hasUrl && hasToken;
  return !isServerlessRuntime();
}

function localRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  if (localCounters.size > 10_000) {
    for (const [storedKey, counter] of localCounters) {
      if (counter.resetAt <= now) localCounters.delete(storedKey);
    }
    if (localCounters.size > 10_000) {
      const oldestKey = localCounters.keys().next().value;
      if (oldestKey) localCounters.delete(oldestKey);
    }
  }
  const current = localCounters.get(key);

  if (!current || current.resetAt <= now) {
    localCounters.set(key, {
      count: 1,
      resetAt: now + WINDOW_SECONDS * 1_000,
    });
    return { status: "allowed" };
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      status: "limited",
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1_000)),
    };
  }

  current.count += 1;
  return { status: "allowed" };
}

async function sharedRateLimit(
  key: string,
  url: string,
  token: string,
): Promise<RateLimitResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        incrementScript,
        "1",
        `rukn:chat:rate:${key}`,
        String(WINDOW_SECONDS),
      ]),
      signal: AbortSignal.timeout(2_000),
      cache: "no-store",
    });
    if (!response.ok) return { status: "unavailable" };

    const result: unknown = await response.json();
    if (
      typeof result !== "object" ||
      result === null ||
      !("result" in result) ||
      typeof result.result !== "number"
    ) {
      return { status: "unavailable" };
    }

    return result.result > MAX_REQUESTS_PER_WINDOW
      ? {
          status: "limited",
          retryAfterSeconds: WINDOW_SECONDS,
        }
      : { status: "allowed" };
  } catch {
    return { status: "unavailable" };
  }
}

export async function enforceChatRateLimit(
  request: Request,
): Promise<RateLimitResult> {
  const key = getClientAddress(request);
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl || redisToken) {
    if (!redisUrl || !redisToken) return { status: "unavailable" };
    return sharedRateLimit(key, redisUrl, redisToken);
  }

  if (isServerlessRuntime()) return { status: "unavailable" };
  return localRateLimit(key);
}

// The company guide makes no external calls. Bound it per process even when
// distributed Redis is unavailable; this path never enables a Gemini call.
export async function enforceGuideRateLimit(request: Request): Promise<RateLimitResult> {
  return localRateLimit("guide:" + getClientAddress(request));
}
