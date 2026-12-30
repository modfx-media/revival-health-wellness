import { unstable_cache } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

/** Build-time fallback pages regenerate quickly instead of sitting on the 1h ISR TTL. */
export const FALLBACK_REVALIDATE_SECONDS = 60;

export function isProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

export function cmsConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL?.trim() && process.env.PAYLOAD_SECRET?.trim(),
  );
}

const cachedFallbackMarker = unstable_cache(
  async () => "fallback",
  ["isr-fallback-revalidate"],
  { revalidate: FALLBACK_REVALIDATE_SECONDS },
);

/**
 * Serve designed fallback without writing it into the ISR/data cache.
 * Runtime: `connection()` makes the render dynamic so Next keeps the last
 * good cached page during regeneration, and the next request retries.
 * `next build`: return the fallback so an unreachable CMS/API cannot fail
 * the build, and mark the route for a 60s revalidate.
 */
export async function serveUncachedFallback<T>(fallback: T): Promise<T> {
  if (isProductionBuild()) {
    await cachedFallbackMarker();
    return fallback;
  }
  await connection();
  return fallback;
}

/** Re-throw Next.js internals (`notFound`, `redirect`, dynamic usage). */
export function rethrowNextInternal(error: unknown): void {
  unstable_rethrow(error);
}
