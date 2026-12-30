import { cmsConfigured } from "@/lib/cache-fallback";
import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import { mergeCmsMeta } from "@/lib/cms/merge-meta";
import { queryRoutedContentByPath } from "@/lib/cms/queries";
import { withCmsTimeout } from "@/lib/cms/safe";
import { normalizePath } from "@/lib/cms/url";
import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import { notFound } from "next/navigation";
import { buildMetadata, geoLeafDescription, geoLeafTitle, SITE } from "@/lib/metadata";
import { geoBusinessSchema, breadcrumbSchema, jsonLd } from "@/lib/schema";
import { getAllGeoPages, getGeoPage, geoHighlights } from "@/lib/locations";
import ServicePage from "@/components/templates/ServicePage";

/** Pre-render every geo landing page at build time. */
export function generateStaticParams() {
  return getAllGeoPages().map((page) => ({ slug: [page.slug] }));
}

// Unlisted paths reach this page so published CMS-only routes can render.
// Geo pages stay prerendered; anything that is neither is a 404 below.
export const dynamicParams = true;

type GeoRouteProps = { params: Promise<{ slug: string[] }> };

async function cmsRoutedPath(slug: string[]) {
  const path = normalizePath(`/${slug.join("/")}`);
  // A successful miss is a real 404. A CMS error throws so ISR never stores one.
  if (!cmsConfigured()) return null;
  return withCmsTimeout(queryRoutedContentByPath(path), "routed content");
}

export async function generateMetadata({ params }: GeoRouteProps) {
  const { slug } = await params;
  const geo = getGeoPage(slug.join("/"));
  if (!geo) {
    const routed = await cmsRoutedPath(slug);
    if (!routed) return buildMetadata({ title: "Not Found", noIndex: true });
    const path = normalizePath(`/${slug.join("/")}`);
    return mergeCmsMeta(
      buildMetadata({
        title: routed.doc.title || SITE.name,
        description: routed.doc.excerpt || SITE.description,
        path,
      }),
      routed.doc,
    );
  }

  // Title carries the city. Canonical stays on the parent service page so
  // ranking signal consolidates onto that URL. This is intentional for every
  // service × city page built in lib/locations.ts (14 cities × 8 services).
  return cmsPageMetadata(
    buildMetadata({
      title: geoLeafTitle(geo.service.name, geo.city.name),
      description: geoLeafDescription(geo.service.name, geo.city.name),
      path: geo.canonical,
    }),
    `/${geo.slug}`,
  );
}

export default async function GeoPage({ params }: GeoRouteProps) {
  const { slug } = await params;
  const geo = getGeoPage(slug.join("/"));

  if (!geo) {
    const routed = await cmsRoutedPath(slug);
    if (!routed) notFound();
    return <RenderRoutedContent collection={routed.collection} doc={routed.doc} />;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            geoBusinessSchema({
              city: geo.city.name,
              path: `/${geo.slug}`,
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: geo.service.name, path: geo.canonical },
              {
                name: `${geo.service.name} in ${geo.city.name}`,
                path: `/${geo.slug}`,
              },
            ]),
          ]),
        }}
      />
      <ServicePage
        eyebrow={`${geo.service.eyebrow} · ${geo.city.name}, NV`}
        title={geo.title}
        intro={geo.description}
        highlights={geoHighlights(geo)}
      />
    </>
  );
}

export const revalidate = 3600;
