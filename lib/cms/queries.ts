import { draftMode } from "next/headers";
import { getPayload } from "payload";
import { cache } from "react";

import config from "@payload-config";
import { publicDoc, publicReadOptions, withPublishedStatus } from "./public-query";
import { normalizePath } from "./url";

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

export const queryRoutedContentByPath = cache(async (path: string) => {
  const normalized = normalizePath(path);
  const draft = await draftEnabled();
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
  if (page) return { collection: "pages" as const, doc: page };

  const posts = await cms.find({
    collection: "posts",
    ...shared,
    where,
  });
  const post = publicDoc(posts.docs[0] as CmsDoc | undefined, draft);
  if (post) return { collection: "posts" as const, doc: post };

  return null;
});

export const queryPublishedMeta = cache(async (path: string) => {
  const normalized = normalizePath(path);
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
});

export async function listPublishedForSitemap(): Promise<CmsDoc[]> {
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
