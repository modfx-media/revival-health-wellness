import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import { getPageContent } from "@/lib/cms/page-content";
import { notFound } from "next/navigation";
import { buildMetadata, geoLeafDescription, geoLeafTitle } from "@/lib/metadata";
import { geoBusinessSchema, breadcrumbSchema, jsonLd } from "@/lib/schema";
import { servicePageDefaults } from "@/lib/content/service-pages";
import { getAllGeoPages, getGeoPage } from "@/lib/locations";
import ServicePage from "@/components/templates/ServicePage";

/** Pre-render every geo landing page at build time. */
export function generateStaticParams() {
  return getAllGeoPages().map((page) => ({ slug: [page.slug] }));
}

// Geo pages are a known, finite set, reject anything else.
export const dynamicParams = false;

type GeoRouteProps = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: GeoRouteProps) {
  const { slug } = await params;
  const geo = getGeoPage(slug.join("/"));
  if (!geo) return buildMetadata({ title: "Not Found", noIndex: true });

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

  if (!geo) notFound();

  const content =
    (await getPageContent(`/${geo.slug}`)) ?? servicePageDefaults(`/${geo.slug}`);
  if (!content) notFound();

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
        eyebrow={content.eyebrow}
        title={content.title}
        intro={content.intro}
        highlights={content.highlights}
        gallery={content.gallery.length ? content.gallery : undefined}
        expectHeading={content.expectHeading}
        expectBody={content.expectBody}
        ctaTitle={content.ctaTitle}
        ctaSubtitle={content.ctaSubtitle}
        ctaPrimaryLabel={content.ctaPrimaryLabel}
        ctaPrimaryHref={content.ctaPrimaryHref}
      />
    </>
  );
}

export const revalidate = 300;
