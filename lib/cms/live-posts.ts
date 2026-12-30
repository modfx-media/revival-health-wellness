import { cache } from "react";

import { cmsDocToBlogPost, type CmsBlogSource } from "./blog-posts";
import type { CmsDoc } from "./queries";

/** Matches `CMS_CACHE_SECONDS` in queries.ts. Kept local so this reader stays Payload-free. */
const CMS_CACHE_SECONDS = 3600;
import type { BlogPost } from "@/lib/content/blog";

const LIVE_POSTS_API = "https://revivalhealthandwellnessgroup.com/api/posts/";
const LIVE_POSTS_PAGE_LIMIT = 20;

type PostsPage = {
  docs?: CmsDoc[];
  hasNextPage?: boolean;
};

/**
 * Published posts from the live Payload API.
 * Local dev has no database, so the designed list stops at the last file
 * in lib/content/blog.ts. The clinic keeps newer articles in Payload.
 *
 * Throws on HTTP failure or incomplete pagination so callers never cache []
 * or a partial list.
 */
export async function fetchLivePublishedDocs(): Promise<CmsDoc[]> {
  const docs: CmsDoc[] = [];

  for (let page = 1; page < LIVE_POSTS_PAGE_LIMIT; page += 1) {
    const url = new URL(LIVE_POSTS_API);
    url.searchParams.set("limit", "100");
    url.searchParams.set("page", String(page));
    url.searchParams.set("sort", "-publishDate");
    url.searchParams.set("depth", "1");

    const response = await fetch(url, { next: { revalidate: CMS_CACHE_SECONDS } });
    if (!response.ok) {
      throw new Error(
        `[cms] live posts HTTP ${response.status} ${response.statusText}`.trim(),
      );
    }

    const data = (await response.json()) as PostsPage;
    if (!Array.isArray(data.docs)) {
      throw new Error("[cms] live posts response missing docs");
    }

    docs.push(...data.docs.filter((doc) => doc._status !== "draft"));
    if (!data.hasNextPage) return docs;
  }

  throw new Error("[cms] live posts pagination incomplete");
}

export const listLivePublishedDocs = cache(fetchLivePublishedDocs);

export const listLivePublishedBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const docs = await listLivePublishedDocs();
  return docs
    .map((doc) => cmsDocToBlogPost(doc as CmsBlogSource))
    .filter((post): post is BlogPost => Boolean(post));
});

export const loadLivePublishedBlog = cache(async (slug: string) => {
  const docs = await listLivePublishedDocs();
  const doc = docs.find((entry) => {
    const post = cmsDocToBlogPost(entry as CmsBlogSource);
    return post?.slug === slug;
  });
  if (!doc) return null;
  const post = cmsDocToBlogPost(doc as CmsBlogSource);
  if (!post) return null;
  return { collection: "posts" as const, doc, post };
});
