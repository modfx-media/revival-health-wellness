import { cache } from "react";

import { cmsDocToBlogPost, type CmsBlogSource } from "./blog-posts";
import { CMS_CACHE_SECONDS, type CmsDoc } from "./queries";
import type { BlogPost } from "@/lib/content/blog";

const LIVE_POSTS_API = "https://revivalhealthandwellnessgroup.com/api/posts/";

type PostsPage = {
  docs?: CmsDoc[];
  hasNextPage?: boolean;
};

/**
 * Published posts from the live Payload API.
 * Local dev has no database, so the designed list stops at the last file
 * in lib/content/blog.ts. The clinic keeps newer articles in Payload.
 */
export const listLivePublishedDocs = cache(async (): Promise<CmsDoc[]> => {
  const docs: CmsDoc[] = [];

  try {
    for (let page = 1; page < 20; page += 1) {
      const url = new URL(LIVE_POSTS_API);
      url.searchParams.set("limit", "100");
      url.searchParams.set("page", String(page));
      url.searchParams.set("sort", "-publishDate");
      url.searchParams.set("depth", "1");

      const response = await fetch(url, { next: { revalidate: CMS_CACHE_SECONDS } });
      if (!response.ok) break;

      const data = (await response.json()) as PostsPage;
      docs.push(
        ...(data.docs ?? []).filter((doc) => doc._status !== "draft"),
      );
      if (!data.hasNextPage) break;
    }
  } catch (error) {
    console.error("[cms] live posts", error);
  }

  return docs;
});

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
