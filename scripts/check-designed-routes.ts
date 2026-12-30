/**
 * Every designed page file must stay on the designed-first list.
 * No database. Run with: tsx scripts/check-designed-routes.ts
 */
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";

import { getLiveAreaPages, getLiveCities } from "../lib/areas";
import { isDesignedRoute } from "../lib/cms/designed-routes";
import { getAllGeoPages } from "../lib/locations";

const root = path.resolve("app/(site)");

function walk(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name === "page.tsx") acc.push(full);
  }
  return acc;
}

function segmentsOf(file: string): string[] {
  const rel = path.relative(root, path.dirname(file));
  if (rel === "") return [];
  return rel.split(path.sep).filter((part) => part.length > 0 && !part.startsWith("("));
}

const KNOWN_DYNAMIC = new Set([
  "areas-we-serve/[city]",
  "areas-we-serve/[city]/[service]",
  "[...slug]",
  "blogs/[slug]",
  "next/draft/[[...path]]",
]);

const files = walk(root);
const staticPaths: string[] = [];
const dynamicKeys: string[] = [];

for (const file of files) {
  const segments = segmentsOf(file);
  if (segments.some((part) => part.startsWith("["))) {
    dynamicKeys.push(segments.join("/"));
    continue;
  }
  staticPaths.push(segments.length ? `/${segments.join("/")}` : "/");
}

for (const key of dynamicKeys) {
  assert.ok(KNOWN_DYNAMIC.has(key), `unclassified dynamic route ${key}`);
}

for (const route of staticPaths) {
  assert.equal(isDesignedRoute(route), true, route);
}

assert.equal(isDesignedRoute("/blogs/any-published-article"), true);
assert.equal(isDesignedRoute("/blogs/nested/extra"), false);
assert.equal(isDesignedRoute("/this-page-does-not-exist"), false);

const geo = getAllGeoPages()[0];
assert.ok(geo);
assert.equal(isDesignedRoute(`/${geo.slug}`), true);

const city = getLiveCities()[0];
assert.ok(city);
assert.equal(isDesignedRoute(`/areas-we-serve/${city.slug}`), true);

const area = getLiveAreaPages()[0];
assert.ok(area);
assert.equal(
  isDesignedRoute(`/areas-we-serve/${area.city.slug}/${area.service.slug}`),
  true,
);

console.log(
  `Designed routes cover ${staticPaths.length} static pages, ${dynamicKeys.length} dynamic templates.`,
);
