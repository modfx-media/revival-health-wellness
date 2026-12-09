import { draftMode } from "next/headers";
import React from "react";

import { isDesignedRoute } from "@/lib/cms/designed-routes";
import { shouldRenderRoutedContent } from "@/lib/cms/public-query";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import { withCMS } from "@/lib/cms/safe";

import { LivePreviewListener } from "./LivePreviewListener";
import { RenderRoutedContent } from "./RenderRoutedContent";

async function drafting(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

/**
 * Designed pages always render their own component.
 * The generic block renderer is only for a published document whose path
 * has no designed page. Drafts never replace the public site.
 * Field-level overrides stay inside the designed pages that already read them.
 */
export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  const draft = await drafting();

  if (isDesignedRoute(path)) {
    if (!draft) return children;
    return (
      <>
        <LivePreviewListener />
        {children}
      </>
    );
  }

  const routed = await withCMS(() => queryRoutedContentByPath(path), null);
  if (!routed || !shouldRenderRoutedContent(routed.doc, draft)) return children;

  return (
    <>
      {draft ? <LivePreviewListener /> : null}
      <RenderRoutedContent collection={routed.collection} doc={routed.doc} />
    </>
  );
}
