/**
 * Cached CMS/API reads must throw on failure. Fallback callers must not store
 * that fallback in the ISR cache.
 *
 * Run with: tsx scripts/check-cache-fallback.ts
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { loadLiveGoogleReviews } from "../lib/google-reviews";
import { fetchLivePublishedDocs } from "../lib/cms/live-posts";

const root = path.resolve(".");

function read(rel: string): string {
  return readFileSync(path.join(root, rel), "utf8");
}

function assertThrowsNotFallback(rel: string, forbidden: string[]) {
  const source = read(rel);
  for (const snippet of forbidden) {
    assert.equal(
      source.includes(snippet),
      false,
      `${rel} still returns a cached fallback: ${snippet}`,
    );
  }
}

async function withMockedFetch(
  impl: typeof fetch,
  run: () => Promise<void>,
): Promise<void> {
  const original = globalThis.fetch;
  globalThis.fetch = impl;
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
}

async function main() {
  assertThrowsNotFallback("lib/google-reviews.ts", [
    "return fallbackPayload()",
  ]);
  assert.match(
    read("lib/google-reviews.ts"),
    /AbortSignal\.timeout\(PLACES_TIMEOUT_MS\)/,
  );
  assert.match(read("lib/google-reviews.ts"), /serveUncachedFallback\(fallbackPayload\(\)\)/);
  assert.match(read("lib/cache-fallback.ts"), /await connection\(\)/);
  assert.match(read("lib/cache-fallback.ts"), /phase-production-build/);
  assert.match(read("lib/cache-fallback.ts"), /FALLBACK_REVALIDATE_SECONDS = 60/);
  assert.match(read("lib/cms/safe.ts"), /serveUncachedFallback\(fallback\)/);
  assert.match(read("lib/cms/posts.ts"), /serveUncachedFallback/);
  assert.match(read("lib/google-reviews.ts"), /throw new Error/);
  assert.equal(
    read("lib/cms/live-posts.ts").includes("if (!response.ok) break;"),
    false,
  );
  assert.match(read("lib/cms/live-posts.ts"), /live posts pagination incomplete/);
  assert.match(read("app/sitemap.ts"), /throw error/);
  assert.match(
    read("app/(site)/(routes)/[...slug]/page.tsx"),
    /A successful miss is a real 404/,
  );

  const previousKey = process.env.GOOGLE_PLACES_API_KEY;
  const previousAlt = process.env.GOOGLE_API_KEY;
  delete process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_API_KEY;
  await assert.rejects(() => loadLiveGoogleReviews(), /credentials are not configured/);
  if (previousKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY;
  else process.env.GOOGLE_PLACES_API_KEY = previousKey;
  if (previousAlt === undefined) delete process.env.GOOGLE_API_KEY;
  else process.env.GOOGLE_API_KEY = previousAlt;

  process.env.GOOGLE_PLACES_API_KEY = "test-key";
  await withMockedFetch(
    async () =>
      new Response(JSON.stringify({ error: { message: "nope" } }), {
        status: 503,
        statusText: "Unavailable",
      }),
    async () => {
      await assert.rejects(() => loadLiveGoogleReviews(), /nope|Unavailable|Places/);
    },
  );

  await withMockedFetch(
    async () =>
      new Response(JSON.stringify({ rating: 5, reviews: [] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    async () => {
      await assert.rejects(
        () => loadLiveGoogleReviews(),
        /did not include a review count/,
      );
    },
  );

  await withMockedFetch(
    async () => new Response("nope", { status: 502, statusText: "Bad Gateway" }),
    async () => {
      await assert.rejects(() => fetchLivePublishedDocs(), /live posts HTTP 502/);
    },
  );

  await withMockedFetch(
    async () =>
      new Response(JSON.stringify({ docs: [{ id: 1, _status: "published" }], hasNextPage: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    async () => {
      await assert.rejects(() => fetchLivePublishedDocs(), /pagination incomplete/);
    },
  );

  console.log("Cached reads throw on failure; fallback path stays uncached.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
