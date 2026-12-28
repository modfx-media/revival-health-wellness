import { draftMode } from "next/headers";
import { cache } from "react";

import {
  mergeServicePage,
  servicePageDefaults,
  type ServicePageCmsFields,
  type ServicePageContent,
} from "@/lib/content/service-pages";

import { publicDoc, publicReadOptions, withPublishedStatus } from "./public-query";
import { getCms, type CmsDoc } from "./queries";
import { withCMS } from "./safe";
import { normalizePath } from "./url";

type ServicePageDoc = CmsDoc & {
  servicePage?: ServicePageCmsFields | null;
};

async function draftEnabled(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

async function loadServiceFields(path: string): Promise<ServicePageCmsFields | null> {
  const draft = await draftEnabled();
  const cms = await getCms();
  const result = await cms.find({
    collection: "pages",
    depth: 0,
    limit: 1,
    ...publicReadOptions(draft),
    where: withPublishedStatus({ path: { equals: normalizePath(path) } }, draft),
  });
  const doc = publicDoc(result.docs[0] as ServicePageDoc | undefined, draft);
  return doc?.servicePage ?? null;
}

/**
 * Published service/geo copy merged over the designed defaults.
 * Drafts are read only in draft mode. A missing or empty CMS keeps the default.
 * Returns null when this path does not use the ServicePage template.
 */
export const getPageContent = cache(async (path: string): Promise<ServicePageContent | null> => {
  const defaults = servicePageDefaults(path);
  if (!defaults) return null;
  const cms = await withCMS(() => loadServiceFields(path), null);
  return mergeServicePage(defaults, cms);
});
