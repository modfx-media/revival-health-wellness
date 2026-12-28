import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import { getPageContent } from "@/lib/cms/page-content";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema, breadcrumbSchema, jsonLd } from "@/lib/schema";
import { servicePageDefaults } from "@/lib/content/service-pages";
import ServicePage from "@/components/templates/ServicePage";

const TITLE = "IV Hydration";
const PATH = "/iv-hydration";
const DESCRIPTION =
  "Discover IV Hydration at Revival Health & Wellness, a personalized, physician-led approach designed to help you look and feel your best.";

export async function generateMetadata() {
  const fallback = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});
  return cmsPageMetadata(fallback);
}

export default async function Page() {
  const content = (await getPageContent(PATH)) ?? servicePageDefaults(PATH);
  if (!content) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema({ name: TITLE, description: DESCRIPTION, path: PATH }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: TITLE, path: PATH },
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
