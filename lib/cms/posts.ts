import { unstable_cache } from "next/cache";
import { cache } from "react";

import { BLOG_POSTS, type BlogPost } from "@/lib/content/blog";
import {
  cmsConfigured,
  rethrowNextInternal,
  serveUncachedFallback,
} from "@/lib/cache-fallback";

import { cmsDocToBlogPost, mergeBlogPosts, publicBlogPosts, type CmsBlogSource } from "./blog-posts";
import { listLivePublishedBlogPosts, loadLivePublishedBlog } from "./live-posts";
import { publicDoc, publicReadOptions, withPublishedStatus } from "./public-query";
import {
  CMS_CACHE_SECONDS,
  CMS_CACHE_TAG,
  getCms,
  queryRoutedContentByPath,
  type CmsDoc,
} from "./queries";
import { withCmsTimeout } from "./safe";

async function findPublishedBlogPosts(): Promise<BlogPost[]> {
  const cms = await getCms();
  const docs: CmsDoc[] = [];
  let page = 1;

  while (page < 20) {
    const result = await cms.find({
      collection: "posts",
      depth: 1,
      limit: 100,
      page,
      sort: "-publishDate",
      ...publicReadOptions(false),
      where: withPublishedStatus(undefined, false),
    });
    docs.push(
      ...(result.docs as CmsDoc[]).filter((doc) => publicDoc(doc, false)),
    );
    if (!result.hasNextPage) break;
    page += 1;
    if (page >= 20 && result.hasNextPage) {
      throw new Error("[cms] blog post pagination incomplete");
    }
  }

  return docs
    .map((doc) => cmsDocToBlogPost(doc as CmsBlogSource))
    .filter((post): post is BlogPost => Boolean(post));
}

const cachedPublishedBlogPosts = unstable_cache(
  findPublishedBlogPosts,
  ["cms:blog-posts"],
  { tags: [CMS_CACHE_TAG], revalidate: CMS_CACHE_SECONDS },
);

export const listPublishedBlogPosts = cache(() => cachedPublishedBlogPosts());

function designedBlogSlug(slug: string): boolean {
  return BLOG_POSTS.some((post) => post.slug === slug);
}

/** Database posts when Payload is configured, otherwise the live published API. */
export async function publishedBlogPosts(): Promise<BlogPost[]> {
  try {
    if (cmsConfigured()) {
      return await withCmsTimeout(listPublishedBlogPosts(), "blog posts");
    }
    return await listLivePublishedBlogPosts();
  } catch (error) {
    rethrowNextInternal(error);
    console.error("[cms] blog posts", error);
    // Designed posts still render. An empty CMS list is not stored in ISR.
    return serveUncachedFallback([]);
  }
}

export async function resolvePublishedBlog(slug: string) {
  try {
    if (cmsConfigured()) {
      return await withCmsTimeout(loadPublishedBlog(slug), `blog ${slug}`);
    }
    return await loadLivePublishedBlog(slug);
  } catch (error) {
    rethrowNextInternal(error);
    console.error("[cms] blog", slug, error);
    // Designed articles can fall back uncached. CMS-only slugs must throw so a
    // DB blip never caches a 404.
    if (designedBlogSlug(slug)) return serveUncachedFallback(null);
    throw error;
  }
}

export async function relatedJournalPosts(post: BlogPost, limit = 3): Promise<BlogPost[]> {
  const cmsPosts = await publishedBlogPosts();
  const pool = publicBlogPosts(mergeBlogPosts(BLOG_POSTS, cmsPosts)).filter(
    (item) => item.slug !== post.slug,
  );
  const same = pool.filter((item) => item.category === post.category);
  const rest = pool.filter((item) => item.category !== post.category);
  return [...same, ...rest].slice(0, limit);
}

export const loadPublishedBlog = cache(async (slug: string) => {
  const routed = await queryRoutedContentByPath(`/blogs/${slug}`);
  if (!routed) return null;
  const post = cmsDocToBlogPost(routed.doc as CmsBlogSource);
  if (!post || post.slug !== slug) return null;
  return { collection: routed.collection, doc: routed.doc, post };
});
