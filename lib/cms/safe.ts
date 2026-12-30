import {
  cmsConfigured,
  rethrowNextInternal,
  serveUncachedFallback,
} from "@/lib/cache-fallback";

/** Short enough that a hung database cannot stall a page render or the build. */
export const CMS_FETCH_TIMEOUT_MS = 2500;

export { cmsConfigured };

/**
 * A down database must never 500 the public site. Designed pages stay up.
 * `/admin` and `/api` do not use this wrapper — those should fail loudly.
 *
 * Cached Payload reads throw on failure. This caller catches, then serves
 * the designed fallback without storing it in the ISR cache.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!cmsConfigured()) return serveUncachedFallback(fallback);

  let timer: ReturnType<typeof setTimeout> | undefined;
  const work = fn().then(
    (value) => ({ ok: true as const, value }),
    (error: unknown) => ({ ok: false as const, error }),
  );

  try {
    const result = await Promise.race([
      work,
      new Promise<{ ok: false; error: Error }>((resolve) => {
        timer = setTimeout(() => {
          resolve({
            ok: false,
            error: new Error(`[cms] timed out after ${CMS_FETCH_TIMEOUT_MS}ms`),
          });
        }, CMS_FETCH_TIMEOUT_MS);
      }),
    ]);
    if (result.ok) return result.value;
    rethrowNextInternal(result.error);
    console.error("[cms]", result.error);
    return serveUncachedFallback(fallback);
  } catch (error) {
    rethrowNextInternal(error);
    console.error("[cms]", error);
    return serveUncachedFallback(fallback);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** Throw on timeout so sitemap/strict readers never cache a partial result. */
export async function withCmsTimeout<T>(
  work: Promise<T>,
  label: string,
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`[cms] ${label} timed out after ${CMS_FETCH_TIMEOUT_MS}ms`));
        }, CMS_FETCH_TIMEOUT_MS);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
