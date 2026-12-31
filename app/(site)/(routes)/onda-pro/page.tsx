import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import { buildMetadata } from "@/lib/metadata";
import {
  serviceSchema,
  breadcrumbSchema,
  faqSchema,
  jsonLd,
} from "@/lib/schema";
import CTABanner from "@/components/ui/CTABanner";
import { FAQSection, RelatedServices } from "@/components/templates/HormoneSections";
import { OctoProVideoShowcase } from "@/components/templates/OctoProVideoShowcase";
import OndaProHero from "@/components/onda-pro/OndaProHero";
import OndaProConcerns from "@/components/onda-pro/OndaProConcerns";
import OndaProHandpieces from "@/components/onda-pro/OndaProHandpieces";
import OndaProTreatmentSelector from "@/components/onda-pro/OndaProTreatmentSelector";
import OndaProBeforeAfter from "@/components/onda-pro/OndaProBeforeAfter";
import OndaProExperience from "@/components/onda-pro/OndaProExperience";
import OndaProSignatureCollection from "@/components/onda-pro/OndaProSignatureCollection";
import { ONDA_FAQS } from "@/components/onda-pro/content";

const TITLE = "ONDA Pro";
const META_TITLE = "ONDA Pro Las Vegas | Body Contouring & Cellulite Treatments";
const PATH = "/onda-pro/";
const DESCRIPTION =
  "Discover advanced ONDA Pro Coolwaves technology at Revival Health & Wellness. Personalized body contouring consultations in Las Vegas and Summerlin.";

export async function generateMetadata() {
  const fallback = buildMetadata({
    title: META_TITLE,
    description: DESCRIPTION,
    path: PATH,
    images: ["/images/octopro-onda/octopro-machine.webp"],
  });
  return cmsPageMetadata(fallback);
}

export default function OndaProPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema({ name: TITLE, description: DESCRIPTION, path: PATH }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Aesthetics", path: "/aesthetics/" },
              { name: "ONDA Pro", path: PATH },
            ]),
            faqSchema([...ONDA_FAQS]),
          ]),
        }}
      />

      <OndaProHero />
      <OndaProConcerns />
      <OndaProHandpieces />
      <OndaProTreatmentSelector />
      <OctoProVideoShowcase />
      <OndaProBeforeAfter />
      <OndaProExperience />
      <OndaProSignatureCollection />

      <p className="mx-auto max-w-3xl px-4 pb-4 text-center text-xs font-light leading-relaxed text-revival-charcoal/50 sm:px-6">
        In the United States, ONDA Pro is intended for therapeutic tissue
        heating and temporary improvement in the appearance of cellulite.
        Individual results may vary.
      </p>

      <div id="faqs">
        <FAQSection faqs={[...ONDA_FAQS]} />
      </div>

      <RelatedServices
        items={[
          {
            label: "Emsculpt NEO",
            href: "/emsculpt-neo/",
            blurb:
              "Muscle strengthening and toning that may be discussed alongside a personalized body sculpting plan.",
          },
          {
            label: "Everesse RF Skin Tightening",
            href: "/everesse-rf-skin-tightening-and-rejuvenation/",
            blurb:
              "A skin-quality option the medical team may consider when layering treatments is clinically appropriate.",
          },
          {
            label: "Weight Loss Program",
            href: "/weight-loss/",
            blurb:
              "Physician-guided medical weight loss for patients whose first goal is overall weight change.",
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 lg:px-8">
        <CTABanner
          title="Start with a personalized ONDA Pro consultation."
          subtitle="Book an ONDA Pro consultation with a $50 booking deposit. Our medical team will assess your goals and design a personalized protocol."
        />
      </div>
    </>
  );
}

export const revalidate = 3600;
