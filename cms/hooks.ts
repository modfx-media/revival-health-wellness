import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

import { isPublicPath } from "./preview";

const POST_LISTINGS = ["/blogs", "/sitemap-page", "/sitemap.xml"];

type PathDoc = {
  path?: unknown;
  slug?: unknown;
  pageKind?: unknown;
};

function isHomeDoc(doc: PathDoc | null | undefined): boolean {
  if (!doc) return false;
  return doc.path === "/" || doc.slug === "home" || doc.pageKind === "home";
}

function collectPaths(paths: unknown[]): string[] {
  const unique = new Set<string>();
  for (const path of paths) {
    if (!isPublicPath(path)) continue;
    unique.add(path);
    if (path !== "/") {
      unique.add(path.endsWith("/") ? path : `${path}/`);
    }
  }
  return [...unique];
}

/**
 * Revalidate the public cache. Never throws: admin saves and CLI scripts
 * have no Next.js static generation store.
 */
async function revalidateContent(paths: unknown[]) {
  if (process.env.CMS_IMPORT_APPLY === "1") return;
  const targets = collectPaths(paths);
  try {
    const { revalidatePath, revalidateTag } = await import("next/cache");
    try {
      revalidateTag("cms", "max");
    } catch (error) {
      console.error("[cms] revalidateTag", error);
    }
    for (const path of targets) {
      try {
        revalidatePath(path);
      } catch (error) {
        console.error("[cms] revalidatePath", error);
      }
    }
  } catch (error) {
    console.error("[cms] revalidate", error);
  }
}

function pathsForChange(
  collection: string | undefined,
  doc: PathDoc | null | undefined,
  previousDoc: PathDoc | null | undefined,
): unknown[] {
  const paths: unknown[] = [doc?.path, previousDoc?.path];
  if (isHomeDoc(doc) || isHomeDoc(previousDoc)) paths.push("/");
  if (collection === "posts") paths.push(...POST_LISTINGS);
  return paths;
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  collection,
}) => {
  void revalidateContent(
    pathsForChange(collection?.slug, doc, previousDoc),
  );
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({
  doc,
  collection,
}) => {
  void revalidateContent(pathsForChange(collection?.slug, doc, undefined));
  return doc;
};

/**
 * Globals have no public path and Payload does not expose afterDelete for them
 * (a global is updated, not removed). Refresh `/`, which the root layout wraps.
 */
export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc }) => {
  void revalidateContent(["/"]);
  return doc;
};
