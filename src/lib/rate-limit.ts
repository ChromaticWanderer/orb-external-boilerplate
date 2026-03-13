import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

/**
 * Create a rate limiter instance with Upstash Redis.
 * Defaults to 10 requests per 10-second sliding window.
 */
export function createRateLimit(
  options: {
    requests?: number;
    window?: `${number} s` | `${number} m` | `${number} h` | `${number} d`;
  } = {}
) {
  const { requests = 10, window = "10 s" } = options;

  return new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(requests, window),
    analytics: true,
  });
}

/** Default rate limiter instance */
export const rateLimit = createRateLimit();

/**
 * Wrap an API route handler with rate limiting.
 * Uses the client IP (or "anonymous") as the identifier.
 * Returns 429 if the limit is exceeded.
 */
export function withRateLimit(
  handler: (request: Request) => Promise<NextResponse> | NextResponse,
  limiter?: Ratelimit
) {
  const rl = limiter ?? rateLimit;

  return async (request: Request) => {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "anonymous";

    const { success, limit, remaining, reset } = await rl.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": limit.toString(),
            "X-RateLimit-Remaining": remaining.toString(),
            "X-RateLimit-Reset": reset.toString(),
          },
        }
      );
    }

    const response = await handler(request);
    response.headers.set("X-RateLimit-Limit", limit.toString());
    response.headers.set("X-RateLimit-Remaining", remaining.toString());
    response.headers.set("X-RateLimit-Reset", reset.toString());

    return response;
  };
}
