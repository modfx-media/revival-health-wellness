import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { LivePreviewListener } from "@/components/cms/LivePreviewListener";
import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import { isDesignedRoute } from "@/lib/cms/designed-routes";
import { queryDraftRoutedContentByPath } from "@/lib/cms/queries";
import { withCMS } from "@/lib/cms/safe";
import { normalizePath } from "@/lib/cms/url";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ path?: string[] }> };

function publicUrlWithoutDraft(pathname: string): string {
  return `${pathname}?cms_draft=off`;
}

/**
 * Preview target for draft-cookie requests (rewritten by proxy.ts).
 * Designed pages render from the static site, so only CMS documents are
 * previewed here. Blog articles are the exception: they render from the CMS.
 */
export default async function DraftPreviewPage({ params }: Props) {
  const { path = [] } = await params;
  const pathname = normalizePath(`/${path.join("/")}`);

  const { isEnabled } = await draftMode();
  if (!isEnabled) redirect(publicUrlWithoutDraft(pathname));

  const designed = isDesignedRoute(pathname) && !pathname.startsWith("/blogs/");
  if (designed) redirect(publicUrlWithoutDraft(pathname));

  const routed = await withCMS(() => queryDraftRoutedContentByPath(pathname), null);
  if (!routed) redirect(publicUrlWithoutDraft(pathname));

  return (
    <>
      <LivePreviewListener />
      <RenderRoutedContent collection={routed.collection} doc={routed.doc} />
    </>
  );
}
