import { draftMode } from "next/headers";
import { getPayload } from "payload";
import { unstable_cache } from "next/cache";
import { cache } from "react";

import config from "@payload-config";
import { publicDoc, publicReadOptions, withPublishedStatus } from "./public-query";
import { normalizePath } from "./url";

export const CMS_CACHE_TAG = "cms";
export const CMS_CACHE_SECONDS = 3600;

export type CmsMeta = {
  title?: string | null;
  description?: string | null;
  canonicalUrl?: string | null;
  noIndex?: boolean | null;
  noFollow?: boolean | null;
  excludeFromSitemap?: boolean | null;
};

export type CmsDoc = {
  id: string | number;
  title?: string | null;
  excerpt?: string | null;
  path?: string | null;
  pageKind?: string | null;
  content?: unknown;
  legacyBody?: string | null;
  coverPath?: string | null;
  cover?: unknown;
  boosted?: boolean | null;
  featured?: boolean | null;
  searchPriority?: number | null;
  slug?: string | null;
  _status?: string | null;
  publishDate?: string | null;
  readMinutes?: number | null;
  author?: unknown;
  tags?: { tag?: string | null }[] | null;
  createdAt?: string;
  updatedAt?: string;
  meta?: CmsMeta | null;
  category?: { title?: string | null } | string | number | null;
};

async function draftEnabled(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

export async function getCms() {
  return getPayload({ config });
}

async function payload() {
  return getCms();
}

type RoutedContent = { collection: "pages" | "posts"; doc: CmsDoc };

async function findRoutedContent(
  normalized: string,
  draft: boolean,
): Promise<RoutedContent | null> {
  const cms = await payload();
  const shared = {
    // Depth 2 populates the cover upload and images nested in rich text.
    depth: 2,
    limit: 1,
    ...publicReadOptions(draft),
  } as const;
  const where = withPublishedStatus({ path: { equals: normalized } }, draft);

  const pages = await cms.find({
    collection: "pages",
    ...shared,
    where,
  });
  const page = publicDoc(pages.docs[0] as CmsDoc | undefined, draft);
  if (page) return { collection: "pages", doc: page };

  const posts = await cms.find({
    collection: "posts",
    ...shared,
    where,
  });
  const post = publicDoc(posts.docs[0] as CmsDoc | undefined, draft);
  if (post) return { collection: "posts", doc: post };

  return null;
}

const cachedPublishedRoutedContent = unstable_cache(
  (normalized: string) => findRoutedContent(normalized, false),
  ["cms:routed-content"],
  { tags: [CMS_CACHE_TAG], revalidate: CMS_CACHE_SECONDS },
);

/** Draft preview reads bypass the cache. Public reads are cached and always published-only. */
export const queryRoutedContentByPath = cache(async (path: string) => {
  const normalized = normalizePath(path);
  if (await draftEnabled()) return findRoutedContent(normalized, true);
  return cachedPublishedRoutedContent(normalized);
});

async function findPublishedMeta(normalized: string): Promise<CmsDoc | null> {
  const cms = await payload();
  const shared = {
    depth: 0,
    limit: 1,
    ...publicReadOptions(false),
    select: {
      title: true,
      excerpt: true,
      path: true,
      meta: true,
      boosted: true,
      _status: true,
    },
  } as const;
  const where = withPublishedStatus({ path: { equals: normalized } }, false);

  const pages = await cms.find({
    collection: "pages",
    ...shared,
    where,
  });
  const page = publicDoc(pages.docs[0] as CmsDoc | undefined, false);
  if (page) return page;

  const posts = await cms.find({
    collection: "posts",
    ...shared,
    where,
  });
  return publicDoc(posts.docs[0] as CmsDoc | undefined, false);
}

const cachedPublishedMeta = unstable_cache(
  (normalized: string) => findPublishedMeta(normalized),
  ["cms:published-meta"],
  { tags: [CMS_CACHE_TAG], revalidate: CMS_CACHE_SECONDS },
);

export const queryPublishedMeta = cache(async (path: string) => {
  return cachedPublishedMeta(normalizePath(path));
});

async function findPublishedForSitemap(): Promise<CmsDoc[]> {
  const cms = await payload();
  const docs: CmsDoc[] = [];

  for (const collection of ["pages", "posts"] as const) {
    let page = 1;
    while (page < 50) {
      const result = await cms.find({
        collection,
        depth: 0,
        limit: 100,
        page,
        ...publicReadOptions(false),
        where: withPublishedStatus(undefined, false),
        select: {
          path: true,
          meta: true,
          updatedAt: true,
          boosted: true,
          _status: true,
          ...(collection === "posts" ? { publishDate: true } : {}),
        },
      });
      docs.push(
        ...(result.docs as CmsDoc[]).filter((doc) => publicDoc(doc, false)),
      );
      if (!result.hasNextPage) break;
      page += 1;
    }
  }

  return docs;
}

export const listPublishedForSitemap = unstable_cache(
  findPublishedForSitemap,
  ["cms:sitemap"],
  { tags: [CMS_CACHE_TAG], revalidate: CMS_CACHE_SECONDS },
);
