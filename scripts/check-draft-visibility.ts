/**
 * Draft Payload rows must not change the public render path.
 * No database. Run with: tsx scripts/check-draft-visibility.ts
 */
import assert from "node:assert/strict";
import type { Metadata } from "next";

import { mergeCmsMeta } from "../lib/cms/merge-meta";
import {
  publicDoc,
  publicReadOptions,
  publishedOrDefault,
  publishedStatusWhere,
  shouldRenderRoutedContent,
  withPublishedStatus,
} from "../lib/cms/public-query";

const designedMeta: Metadata = {
  title: { absolute: "Designed title" },
  description: "Designed description",
};

const draftPage = {
  _status: "draft",
  title: "Draft title that must not ship",
  path: "/botox",
  excerpt: "Draft excerpt",
  meta: { title: "Draft SEO title", description: "Draft SEO description" },
};

const publishedPage = {
  ...draftPage,
  _status: "published",
  title: "Published title",
  meta: { title: "Published SEO title", description: "Published SEO description" },
};

const read = publicReadOptions(false);
assert.equal(read.draft, false);
assert.equal(read.overrideAccess, false, "public reads must not bypass access");

const preview = publicReadOptions(true);
assert.equal(preview.draft, true);
assert.equal(preview.overrideAccess, true);

const publicWhere = withPublishedStatus({ path: { equals: "/botox" } }, false);
assert.deepEqual(publicWhere, {
  and: [{ path: { equals: "/botox" } }, publishedStatusWhere],
});
assert.deepEqual(withPublishedStatus(undefined, false), publishedStatusWhere);
assert.deepEqual(withPublishedStatus({ path: { equals: "/botox" } }, true), {
  path: { equals: "/botox" },
});

assert.equal(publicDoc(draftPage, false), null);
assert.equal(publicDoc({ _status: null }, false), null);
assert.equal(publicDoc(null, false), null);
assert.equal(publicDoc(publishedPage, false), publishedPage);
assert.equal(publicDoc(draftPage, true), draftPage);

assert.equal(shouldRenderRoutedContent(draftPage, false), false);
assert.equal(shouldRenderRoutedContent(publishedPage, false), true);
assert.equal(shouldRenderRoutedContent(draftPage, true), true);
assert.equal(shouldRenderRoutedContent(null, false), false);

const publicSource = publicDoc(draftPage, false);
const publicMeta = publicSource ? mergeCmsMeta(designedMeta, publicSource) : designedMeta;
assert.equal(publicMeta, designedMeta);
assert.equal(
  typeof publicMeta.title === "object" && publicMeta.title && "absolute" in publicMeta.title
    ? publicMeta.title.absolute
    : publicMeta.title,
  "Designed title",
);

const publishedSource = publicDoc(publishedPage, false);
assert.ok(publishedSource);
const publishedMeta = mergeCmsMeta(designedMeta, publishedSource);
assert.equal(
  typeof publishedMeta.title === "object" && publishedMeta.title && "absolute" in publishedMeta.title
    ? publishedMeta.title.absolute
    : publishedMeta.title,
  "Published SEO title",
);

const designedGlobal = { phone: "(702) 963-1154", announcement: "" };
assert.deepEqual(
  publishedOrDefault({ _status: "draft", phone: "draft-phone", announcement: "draft" }, designedGlobal, false),
  designedGlobal,
);
assert.deepEqual(publishedOrDefault(null, designedGlobal, false), designedGlobal);
assert.deepEqual(publishedOrDefault(undefined, designedGlobal, false), designedGlobal);
const publishedGlobal = { _status: "published", phone: "(702) 000-0000", announcement: "Open" };
assert.equal(publishedOrDefault(publishedGlobal, designedGlobal, false), publishedGlobal);
assert.deepEqual(
  publishedOrDefault({ _status: "draft", phone: "preview", announcement: "preview" }, designedGlobal, true),
  { _status: "draft", phone: "preview", announcement: "preview" },
);

console.log("Draft documents stay off the public render path.");
