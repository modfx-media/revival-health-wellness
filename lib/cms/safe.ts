/** Short enough that a hung database cannot stall a page render or the build. */
const CMS_FETCH_TIMEOUT_MS = 2500;

/**
 * A down database must never 500 the public site. Designed pages stay up.
 * `/admin` and `/api` do not use this wrapper — those should fail loudly.
 */
export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return fallback;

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
    console.error("[cms]", result.error);
    return fallback;
  } catch (error) {
    console.error("[cms]", error);
    return fallback;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
