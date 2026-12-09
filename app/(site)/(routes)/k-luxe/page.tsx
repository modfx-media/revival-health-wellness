import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import {
  serviceSchema,
  breadcrumbSchema,
  faqSchema,
  jsonLd,
} from "@/lib/schema";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import {
  PillarsGrid,
  FAQSection,
  RelatedServices,
} from "@/components/templates/HormoneSections";

const TITLE = "K-Luxe with Ultra Laser MD";
const PATH = "/k-luxe/";
const DESCRIPTION =
  "K-Luxe in Las Vegas pairs Cynosure Lutronic XERF with the Ultra Laser MD for firmer skin, clearer tone, and smoother texture. Book a consultation at Revival Health and Wellness.";

export async function generateMetadata() {
  const fallback = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    images: ["/images/k-luxe/k-luxe-banner.png"],
  });
  return cmsPageMetadata(fallback);
}

const ULTRA_POINTS = [
  {
    title: "Tone and texture",
    text: "The Ultra Laser MD is a 1927 nm non-ablative fractional thulium laser. It treats the surface of the skin for uneven tone, rough texture, and a dull look, without removing the outer layer the way an ablative resurfacing laser does.",
    icon: "sparkles" as const,
  },
  {
    title: "Sun damage and pigment",
    text: "Cynosure Lutronic indicates the LaseMD Ultra system for coagulation of soft tissue, actinic keratosis, and benign pigmented lesions, including age spots, sunspots, and freckles.",
    icon: "target" as const,
  },
  {
    title: "A short visit",
    text: "Ultra adds about 15 to 25 minutes in the same visit. Expect mild redness, swelling, or a rough texture for about 2 to 3 days. Many people look close to usual the next day.",
    icon: "timer" as const,
  },
];

const FAQS = [
  {
    question: "What is K-Luxe?",
    answer:
      "K-Luxe is the Cynosure Lutronic name for a coordinated plan that pairs XERF with the Ultra Laser MD. XERF addresses firmness in the deeper skin. Ultra addresses tone, texture, and pigment at the surface. It is one treatment plan, not a third device.",
  },
  {
    question: "What is the Ultra Laser MD?",
    answer:
      "Ultra Laser MD is Cynosure Lutronic’s LaseMD Ultra, a 1927 nm non-ablative fractional thulium laser. It creates microscopic treatment zones that support skin revitalization and is indicated for soft-tissue coagulation, actinic keratosis, and benign pigmented lesions such as lentigos, solar lentigos, and freckles.",
  },
  {
    question: "Why isn’t there a separate Ultra page?",
    answer:
      "K-Luxe is the name patients recognize, so this page is built around it and features the Ultra Laser MD here. XERF already has its own page because it is also offered on its own. Ultra does not have a separate page.",
  },
  {
    question: "Does K-Luxe hurt?",
    answer:
      "Most people find K-Luxe tolerable. You feel warmth, and some mild prickling during Ultra. In Cynosure Lutronic’s K-Luxe study, average discomfort was 2.66 out of 10. Numbing is not required. A short topical can be used between XERF and Ultra.",
  },
  {
    question: "What is recovery like after K-Luxe?",
    answer:
      "Expect redness, mild swelling, and a rough, sandpaper-like texture for about 2 to 3 days. Many people look close to usual the next day and return to their routine right away. Your provider sets expectations for your settings.",
  },
  {
    question: "How many treatments will I need?",
    answer:
      "Most people start with two treatments. Your provider sets the spacing and a maintenance plan for your skin.",
  },
  {
    question: "Who makes these devices?",
    answer:
      "Both XERF and the Ultra Laser MD are Cynosure Lutronic devices. They are used within their clearances. K-Luxe is the treatment name for using them together.",
  },
];

export default function KLuxePage() {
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
              { name: "Skin", path: "/skin/" },
              { name: "K-Luxe", path: PATH },
            ]),
            faqSchema(FAQS),
          ]),
        }}
      />

      <PageHero
        eyebrow="Cynosure Lutronic · K-Luxe"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Aesthetics", href: "/aesthetics/" },
          { label: "Skin", href: "/skin/" },
          { label: "K-Luxe" },
        ]}
        title={
          <>
            <span className="relative inline-block italic text-revival-gold">
              K-Luxe
              <span
                aria-hidden
                className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-revival-gold to-transparent"
              />
            </span>{" "}
            with Ultra Laser MD
          </>
        }
        description="The treatment patients ask for by name. K-Luxe pairs Cynosure Lutronic XERF for firmness with the Ultra Laser MD for tone, texture, and sun-damaged skin."
        gallery={["/images/k-luxe/k-luxe-banner.png"]}
        galleryAlts={[
          "K-Luxe treatment with the handpiece resting on the cheek",
        ]}
        compact
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Cynosure Lutronic
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              One page for K-Luxe. Ultra Laser MD is featured here.
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                K-Luxe is not a separate machine. It is Cynosure Lutronic’s name for using two of their devices in one plan. XERF works deeper, for skin that has lost firmness. The Ultra Laser MD works on what you see in the mirror: tone, texture, and pigment from the sun.
              </p>
              <p>
                Most people recognize K-Luxe, so this page is built around that name. Ultra does not have its own page. If you want the tightening device on its own,{" "}
                <Link href="/xerf/" className="text-revival-gold underline-offset-4 hover:underline">
                  XERF skin tightening
                </Link>{" "}
                is already here.
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-revival-gold/20 bg-revival-cream p-8 sm:p-10">
            <img
              src="/images/k-luxe/cynosure-logo.svg"
              alt="Cynosure Lutronic"
              width={827}
              height={98}
              className="h-auto w-full max-w-sm"
            />
            <p className="mt-6 text-sm font-light leading-relaxed text-revival-charcoal/80">
              XERF and the Ultra Laser MD are Cynosure Lutronic devices. The logo patients already know stays with the treatment so the technology is easy to recognize.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-revival-charcoal/85">
              <li>K-Luxe: the plan patients ask for</li>
              <li>Ultra Laser MD: 1927 nm fractional thulium laser</li>
              <li>XERF: radiofrequency firmness, linked from this page</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream px-6 py-8 sm:px-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Patient guides
            </p>
            <h2 className="mt-3 font-heading text-2xl text-revival-dark sm:text-3xl">
              Download the K-Luxe and Ultra Laser MD guides
            </h2>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/downloads/k-luxe-consultation-guide.pdf"
                download="K-LUXE Consultation Guide 2026.pdf"
                className="inline-flex h-12 items-center justify-center rounded-full bg-revival-gold px-6 text-sm font-medium tracking-wide text-revival-dark transition-colors hover:bg-revival-gold-light"
              >
                Download K-Luxe consultation guide
              </a>
              <a
                href="/downloads/ultra-laser-md.pdf"
                download="Ultra Laser MD.pdf"
                className="inline-flex h-12 items-center justify-center rounded-full border border-revival-gold bg-white px-6 text-sm font-medium tracking-wide text-revival-dark transition-colors hover:bg-revival-gold/10"
              >
                Download Ultra Laser MD guide
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Video
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              K-Luxe, XERF and Ultra together
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
              Cynosure Lutronic’s reel for the treatment patients ask for by name. Ultra Laser MD is part of this visit, not a separate page.
            </p>
          </div>
          <div className="mx-auto mt-10 w-full max-w-[340px]">
            <video
              className="aspect-[9/16] w-full rounded-[2rem] bg-black object-cover shadow-[0_40px_120px_-32px_rgba(15,15,15,0.45)]"
              controls
              playsInline
              preload="metadata"
              poster="/images/k-luxe/k-luxe-video-poster.jpg"
            >
              <source src="/videos/k-luxe.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-revival-gold/15 bg-white p-4">
            <Image
              src="/images/xerf/Xerf-Device-Front-No-arm-plus-logo-on-screen-1.png"
              alt="Cynosure Lutronic XERF device used in K-Luxe"
              width={1183}
              height={1920}
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              The pairing
            </p>
            <h2 className="mt-4 font-heading text-3xl text-revival-dark sm:text-4xl">
              Firmness underneath. A clearer surface on top.
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              Skin rarely changes in only one way. A jawline can soften while tone and sunspots show up at the same time. K-Luxe is how those two concerns are treated together. Your provider examines you first and tells you whether you need both, one, or neither.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            K-Luxe
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            One visit. Deep first, then the surface.
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            <p>
              K-Luxe is the name people already know. Cynosure Lutronic uses it for one appointment that treats the skin from deep to shallow. XERF is done first. It works in the deeper skin to support firmness, with collagen remodeling that continues over the following months. The Ultra Laser MD follows right away.
            </p>
            <p>
              Ultra stays on this page. It does not get a separate device page. Ultra adds about 15 to 25 minutes in the same visit. The full appointment is about 90 minutes, depending on the area and whether numbing is used.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-revival-gold">
                K-Luxe
              </p>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark">The plan patients ask for</h3>
              <ul className="mt-6 space-y-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                <li>One appointment, not two separate device pages.</li>
                <li>XERF first, for a visible response and longer-term firmness.</li>
                <li>Ultra next, while collagen underneath keeps remodeling.</li>
                <li>Immediate improvement at the surface, and revitalization that continues.</li>
              </ul>
            </article>
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-revival-gold">
                Ultra Laser MD
              </p>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark">Featured on this page</h3>
              <ul className="mt-6 space-y-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                <li>1927 nm non-ablative fractional thulium laser, also called LaseMD Ultra.</li>
                <li>Surface tone, texture, brightness, and sun-damaged skin.</li>
                <li>Indicated for actinic keratosis and benign pigment such as age spots, sunspots, and freckles.</li>
                <li>Brightness, texture, and skin quality can look different within days.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Before and after
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Results from the K-Luxe materials
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
              Individual results vary. These are the before-and-after cards supplied for this page.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <figure className="overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white">
              <Image
                src="/images/k-luxe/before-after-1.jpg"
                alt="Before and after, 6 weeks after 1 treatment. Courtesy of Lethbridge Plastic Surgery and Aesthetics."
                width={1080}
                height={1351}
                className="h-auto w-full object-contain"
              />
            </figure>
            <figure className="overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white">
              <Image
                src="/images/k-luxe/before-after-2.jpg"
                alt="K-Luxe before and after, XERF plus Ultra, 4 weeks after 2 treatments. Courtesy of K. Leitch, HeLa Beauty and Medical."
                width={1080}
                height={1350}
                className="h-auto w-full object-contain"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Ultra Laser MD
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              How the Ultra laser works
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                Ultra rebuilds the look of the skin with non-ablative, fractionated energy. It does not take the outer layer off the way a conventional resurfacing laser does. Cynosure Lutronic says it can be used on all skin types, all year.
              </p>
              <p>
                The laser treats thousands of microscopic spots in the outer layers. Dull, damaged surface cells are replaced by brighter, smoother skin. Tone, texture, pores, and radiance often improve within days. Ultra adds about 15 to 25 minutes after XERF.
              </p>
            </div>
          </div>
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              After the visit
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              What recovery is described as
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                Treatment day, skin looks flushed and feels warm, like a mild sunburn. Over the next 1 to 3 days, mild redness or swelling settles and the surface can feel rough, like fine sandpaper, as older cells shed.
              </p>
              <p>
                That roughness typically eases within 2 to 3 days, and many people look close to usual the next day. Over the following weeks the complexion looks brighter and smoother. Firmness keeps building for 1 to 3 months as new collagen forms. Numbing is not required.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PillarsGrid
        eyebrow="Ultra Laser MD"
        heading="What the Ultra laser is here to do"
        intro="Ultra is the device featured on this page. It is non-ablative, so it creates microscopic treatment zones without taking the surface of the skin off. Settings are adjusted to your skin and your goals."
        pillars={ULTRA_POINTS}
      />

      <FAQSection faqs={FAQS} />

      <RelatedServices
        items={[
          {
            label: "XERF Skin Tightening",
            href: "/xerf/",
            blurb: "The firming half of K-Luxe, also available on its own.",
          },
          {
            label: "Microneedling",
            href: "/microneedling/",
            blurb: "Another way to work on texture when a laser is not the right first step.",
          },
          {
            label: "CO2 Laser Treatments",
            href: "/co2-laser-treatments/",
            blurb: "A different laser category for patients who need a more intensive resurfacing plan.",
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 lg:px-8">
        <CTABanner
          title="Ask whether K-Luxe fits your skin."
          subtitle="Book a consultation. We will look at firmness, tone, and pigment and tell you if K-Luxe, the Ultra Laser MD, or XERF alone is the right plan."
        />
      </div>
    </>
  );
}

export const revalidate = 300;
