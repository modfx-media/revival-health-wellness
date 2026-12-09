import { getLiveAreaPages, getLiveCities } from "@/lib/areas";
import {
  CONTENT_PAGES,
  LOW_PRIORITY_PAGES,
  PILLAR_SERVICES,
  SUB_SERVICES,
  UTILITY_PAGES,
} from "@/lib/cms/site-paths";
import { getGeoPage } from "@/lib/locations";
import { normalizePath } from "@/lib/cms/url";

/**
 * Paths whose Next.js page is a designed component.
 * A published Payload document must not replace these with the generic renderer.
 */
const STATIC_DESIGNED_PATHS = new Set<string>([
  "/",
  "/areas-we-serve",
  "/lp/emsella-offer",
  "/lp/emsella-offer/thank-you",
  "/lp/p-long",
  "/lp/p-long/thank-you",
  "/lp/p-long-gads",
  "/lp/p-long-gads/thank-you",
  "/lp/weightloss-offer",
  "/lp/weightloss-offer/thank-you",
  "/lp/xerf-offer",
  "/lp/xerf-offer/thank-you",
  ...[
    ...PILLAR_SERVICES,
    ...SUB_SERVICES,
    ...CONTENT_PAGES,
    ...UTILITY_PAGES,
    ...LOW_PRIORITY_PAGES,
  ].map((slug) => `/${slug}`),
]);

let liveAreaPaths: Set<string> | null = null;

function areaPaths(): Set<string> {
  if (liveAreaPaths) return liveAreaPaths;
  const paths = new Set<string>(["/areas-we-serve"]);
  for (const city of getLiveCities()) {
    paths.add(normalizePath(`/areas-we-serve/${city.slug}`));
  }
  for (const { city, service } of getLiveAreaPages()) {
    paths.add(normalizePath(`/areas-we-serve/${city.slug}/${service.slug}`));
  }
  liveAreaPaths = paths;
  return paths;
}

/** True when this URL has a designed page component, including blog, geo, and live area templates. */
export function isDesignedRoute(path: string): boolean {
  const normalized = normalizePath(path || "/");
  if (STATIC_DESIGNED_PATHS.has(normalized)) return true;
  if (normalized === "/blogs") return true;
  if (normalized.startsWith("/blogs/")) {
    const slug = normalized.slice("/blogs/".length);
    return slug.length > 0 && !slug.includes("/");
  }
  if (areaPaths().has(normalized)) return true;
  const slug = normalized.slice(1);
  if (slug.length > 0 && !slug.includes("/") && getGeoPage(slug)) return true;
  return false;
}
