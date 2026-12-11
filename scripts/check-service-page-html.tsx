/**
 * Empty CMS and the exported service/geo drafts must render the same HTML.
 * No database. Run with: tsx scripts/check-service-page-html.tsx
 */
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ServicePage from "../components/templates/ServicePage";
import { buildExport } from "./content-source";
import {
  mergeServicePage,
  servicePageDefaults,
  type ServicePageContent,
} from "../lib/content/service-pages";
import { getAllGeoPages } from "../lib/locations";

function markup(content: ServicePageContent): string {
  return renderToStaticMarkup(
    <ServicePage
      eyebrow={content.eyebrow}
      title={content.title}
      intro={content.intro}
      highlights={content.highlights}
      gallery={content.gallery.length ? content.gallery : undefined}
      expectHeading={content.expectHeading}
      expectBody={content.expectBody}
      ctaTitle={content.ctaTitle}
      ctaSubtitle={content.ctaSubtitle}
      ctaPrimaryLabel={content.ctaPrimaryLabel}
      ctaPrimaryHref={content.ctaPrimaryHref}
    />,
  );
}

const exported = buildExport();
const paths = ["/iv-hydration", ...getAllGeoPages().map((page) => `/${page.slug}`)];
const byPath = new Map(
  exported.records
    .filter((record) => record.collection === "pages" && record.servicePage)
    .map((record) => [record.path, record.servicePage!]),
);

const iv = servicePageDefaults("/iv-hydration");
assert.ok(iv);
const omittedOptionals = renderToStaticMarkup(
  <ServicePage eyebrow={iv.eyebrow} title={iv.title} intro={iv.intro} highlights={iv.highlights} />,
);
assert.equal(omittedOptionals, markup(iv), "explicit defaults match the previous ServicePage call");

let checked = 0;
for (const path of paths) {
  const defaults = servicePageDefaults(path);
  assert.ok(defaults, `defaults ${path}`);
  const fromExport = byPath.get(path);
  assert.ok(fromExport, `export ${path}`);
  assert.equal(exported.records.find((record) => record.path === path)?.status, "draft");

  const emptyCms = markup(mergeServicePage(defaults, null));
  const withExport = markup(mergeServicePage(defaults, fromExport));
  assert.equal(withExport, emptyCms, path);
  checked += 1;
}

console.log(
  `Service and geo HTML matches for ${checked} pages with an empty CMS and with every exported draft applied.`,
);
