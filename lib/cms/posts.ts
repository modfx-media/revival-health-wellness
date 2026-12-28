import { unstable_cache } from "next/cache";
import { cache } from "react";

import { BLOG_POSTS, type BlogPost } from "@/lib/content/blog";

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
import { withCMS } from "./safe";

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

/** Database posts when Payload is configured, otherwise the live published API. */
export async function publishedBlogPosts(): Promise<BlogPost[]> {
  const fromDatabase = await withCMS(() => listPublishedBlogPosts(), null);
  if (fromDatabase) return fromDatabase;
  return listLivePublishedBlogPosts();
}

export async function resolvePublishedBlog(slug: string) {
  const fromDatabase = await withCMS(() => loadPublishedBlog(slug), null);
  if (fromDatabase) return fromDatabase;
  if (process.env.DATABASE_URL && process.env.PAYLOAD_SECRET) return null;
  return loadLivePublishedBlog(slug);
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
