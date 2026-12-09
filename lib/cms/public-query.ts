import type { Where } from "payload";

/**
 * Payload 3 keeps drafts on the main row (`_status: 'draft'`).
 * `draft: false` does not hide them, and the local API defaults to
 * `overrideAccess: true`, which skips access rules. Public reads must
 * ask for published rows and drop anything else before render.
 */

export type StatusDoc = {
  _status?: string | null;
};

export const publishedStatusWhere = {
  _status: { equals: "published" },
} as const;

/** Local API options for a public read. Draft mode is the only preview path. */
export function publicReadOptions(draftMode: boolean): {
  draft: boolean;
  overrideAccess: boolean;
} {
  return {
    draft: draftMode,
    overrideAccess: draftMode,
  };
}

export function withPublishedStatus(
  where: Where | undefined,
  draftMode: boolean,
): Where | undefined {
  if (draftMode) return where;
  if (!where) return publishedStatusWhere;
  return { and: [where, publishedStatusWhere] };
}

/** Draft mode can see a draft. Every other request only sees `_status: published`. */
export function publicDoc<T extends StatusDoc>(
  doc: T | null | undefined,
  draftMode: boolean,
): T | null {
  if (!doc) return null;
  if (draftMode) return doc;
  return doc._status === "published" ? doc : null;
}

/**
 * Globals have no query `where` on findGlobal. An unpublished global
 * (or a missing one) keeps the designed default.
 */
export function publishedOrDefault<T extends StatusDoc, TDefault>(
  doc: T | null | undefined,
  defaults: TDefault,
  draftMode: boolean,
): T | TDefault {
  const visible = publicDoc(doc, draftMode);
  return visible ?? defaults;
}

/** Generic CMS body is only for a visible document on a route with no designed page. */
export function shouldRenderRoutedContent(
  doc: StatusDoc | null | undefined,
  draftMode: boolean,
): boolean {
  return publicDoc(doc, draftMode) !== null;
}
