import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import Image from "next/image";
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
  FAQSection,
  RelatedServices,
} from "@/components/templates/HormoneSections";

const TITLE = "HELIX Laser Skin Resurfacing";
const PATH = "/helix/";
const DESCRIPTION =
  "HELIX is an innovative laser treatment designed to stimulate natural collagen production, improve skin texture, and reveal smoother, brighter, more youthful-looking skin.";

export async function generateMetadata() {
  const fallback = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    images: ["/images/helix/helix-hero-banner.png"],
  });
  return cmsPageMetadata(fallback);
}

const CONCERNS = [
  "Fine lines and wrinkles",
  "Acne scars and surgical scars",
  "Sun damage and age spots",
  "Enlarged pores",
  "Uneven skin tone and texture",
  "Mild skin laxity",
  "Dull, tired-looking skin",
  "Hyperpigmentation",
  "Stretch marks",
  "Visible signs of aging",
];

const BENEFITS = [
  "Stimulates natural collagen production",
  "Improves skin firmness and elasticity",
  "Promotes smoother, softer skin",
  "Brightens and revitalizes your complexion",
  "Minimizes the appearance of pores and scars",
  "Encourages natural skin renewal",
  "Offers customizable treatment intensity",
  "Provides minimal downtime options",
  "Delivers non-surgical skin rejuvenation",
  "Supports progressive, natural-looking results",
];

const WHY = [
  "Advanced dual-laser technology",
  "Personalized treatment plans",
  "Multiple skin concerns addressed in one treatment",
  "Flexible recovery options",
  "Non-surgical approach to anti-aging",
  "Natural-looking rejuvenation",
];

const FAQS = [
  {
    question: "What is HELIX?",
    answer:
      "HELIX is an innovative laser treatment designed to stimulate natural collagen production, improve skin texture and reveal smoother, brighter, more youthful-looking skin. With customizable treatments tailored to your unique skin concerns, HELIX offers everything from gentle skin renewal to more intensive resurfacing.",
  },
  {
    question: "What can HELIX treat?",
    answer:
      "HELIX can treat fine lines and wrinkles, acne scars and surgical scars, sun damage and age spots, enlarged pores, uneven skin tone and texture, mild skin laxity, dull, tired-looking skin, hyperpigmentation, stretch marks, and visible signs of aging.",
  },
  {
    question: "What are the benefits of HELIX?",
    answer:
      "HELIX stimulates natural collagen production, improves skin firmness and elasticity, promotes smoother, softer skin, brightens and revitalizes your complexion, minimizes the appearance of pores and scars, encourages natural skin renewal, offers customizable treatment intensity, provides minimal downtime options, delivers non-surgical skin rejuvenation, and supports progressive, natural-looking results.",
  },
  {
    question: "How does HELIX work?",
    answer:
      "HELIX combines advanced laser technologies to target both the surface and deeper layers of the skin. By encouraging the body's natural healing response and stimulating collagen production, HELIX helps improve skin quality, texture and firmness over time. Each treatment is personalized based on your skin type, aesthetic goals and desired recovery time.",
  },
  {
    question: "Is HELIX treatment the same for everyone?",
    answer:
      "Each treatment is personalized based on your skin type, aesthetic goals and desired recovery time. HELIX offers everything from gentle skin renewal to more intensive resurfacing.",
  },
  {
    question: "Does HELIX have downtime?",
    answer:
      "HELIX provides minimal downtime options and flexible recovery options. Each treatment is personalized based on your skin type, aesthetic goals and desired recovery time.",
  },
  {
    question: "Is HELIX surgery?",
    answer:
      "HELIX delivers non-surgical skin rejuvenation and is a non-surgical approach to anti-aging.",
  },
  {
    question: "Why choose HELIX?",
    answer:
      "HELIX offers advanced dual-laser technology, personalized treatment plans, multiple skin concerns addressed in one treatment, flexible recovery options, a non-surgical approach to anti-aging, and natural-looking rejuvenation.",
  },
];

export default function HelixPage() {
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
              { name: "HELIX", path: PATH },
            ]),
            faqSchema(FAQS),
          ]),
        }}
      />

      <PageHero
        eyebrow="Skin"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Aesthetics", href: "/aesthetics/" },
          { label: "Skin", href: "/skin/" },
          { label: "HELIX" },
        ]}
        title="HELIX Laser Skin Resurfacing"
        description="Renew. Restore. Reveal Your Glow."
        gallery={["/images/helix/helix-hero-banner.png"]}
        galleryAlts={["A woman with smooth, even-looking skin"]}
        compact
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            HELIX Laser Skin Resurfacing
          </h2>
          <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            <p>
              Experience advanced skin rejuvenation with HELIX, an innovative laser treatment designed to stimulate natural collagen production, improve skin texture and reveal smoother, brighter, more youthful-looking skin.
            </p>
            <p>
              With customizable treatments tailored to your unique skin concerns, HELIX offers everything from gentle skin renewal to more intensive resurfacing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white lg:aspect-auto lg:min-h-[32rem]">
            <Image
              src="/images/helix/helix-acne-scars-and-texture.png"
              alt="Close-up of facial skin showing acne scars and uneven texture"
              fill
              quality={90}
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              What Can HELIX Treat?
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {CONCERNS.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-revival-gold/15 bg-white px-4 py-3 text-sm font-light text-revival-charcoal/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Benefits of HELIX
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-revival-gold/15 bg-revival-cream px-5 py-4 text-sm font-light leading-relaxed text-revival-charcoal/85"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              How Does HELIX Work?
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                HELIX combines advanced laser technologies to target both the surface and deeper layers of the skin. By encouraging the body&apos;s natural healing response and stimulating collagen production, HELIX helps improve skin quality, texture and firmness over time.
              </p>
              <p>
                Each treatment is personalized based on your skin type, aesthetic goals and desired recovery time.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white lg:aspect-auto lg:min-h-[22rem]">
            <Image
              src="/images/helix/helix-fine-lines-and-sun-damage.png"
              alt="Close-up of facial skin showing fine lines and sun damage"
              fill
              quality={90}
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Reveal Your Most Radiant Skin Yet
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              Whether you&apos;re looking to soften fine lines, restore your youthful glow or improve years of sun damage, HELIX offers a personalized approach to smoother, healthier, more radiant-looking skin.
            </p>
            <h3 className="mt-10 font-heading text-2xl text-revival-dark">
              Why Choose HELIX?
            </h3>
            <ul className="mt-5 grid gap-3">
              {WHY.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-revival-gold/15 bg-revival-cream px-4 py-3 text-sm font-light text-revival-charcoal/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white lg:aspect-auto lg:min-h-[36rem]">
            <Image
              src="/images/helix/helix-face-and-neck.png"
              alt="A woman showing the face and neck"
              fill
              quality={90}
              sizes="(max-width: 1024px) 90vw, 520px"
              className="object-cover object-[center_20%]"
            />
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            HELIX Laser Skin Resurfacing
          </h2>
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center rounded-[1.75rem] border border-revival-gold/15 bg-white px-6 py-8">
            <Image
              src="/images/helix/helix-device.jpg"
              alt="The HELIX laser machine"
              width={1024}
              height={1024}
              quality={90}
              sizes="(max-width: 768px) 80vw, 380px"
              className="h-auto w-full max-w-[380px] object-contain"
            />
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white">
              <Image
                src="/images/helix/helix-treatment-woman.png"
                alt="A HELIX laser treatment on the face"
                fill
                quality={90}
                sizes="(max-width: 640px) 90vw, 460px"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white">
              <Image
                src="/images/helix/helix-treatment-man.png"
                alt="A HELIX laser treatment on the face, with the device beside the treatment chair"
                fill
                quality={90}
                sizes="(max-width: 640px) 90vw, 460px"
                className="object-cover object-[72%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Before and after
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
              Individual results vary.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                src: "/images/helix/01-helix-before-and-after.jpg",
                alt: "HELIX before and after, cheek texture and pigmentation",
              },
              {
                src: "/images/helix/02-helix-before-and-after.jpg",
                alt: "HELIX before and after, acne scarring and texture",
              },
              {
                src: "/images/helix/03-helix-before-and-after.jpg",
                alt: "HELIX before and after, redness and uneven texture",
              },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[1496/1168] overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <RelatedServices
        items={[
          {
            label: "CO2 Laser Treatments",
            href: "/co2-laser-treatments/",
            blurb: "Another laser option when your skin needs a different resurfacing plan.",
          },
          {
            label: "Microneedling",
            href: "/microneedling/",
            blurb: "A way to work on texture and collagen when a laser is not the right first step.",
          },
          {
            label: "XERF",
            href: "/xerf/",
            blurb: "Skin tightening and lifting when firmness is the main concern.",
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 lg:px-8">
        <CTABanner
          title="Reveal Your Most Radiant Skin Yet"
          subtitle="HELIX offers a personalized approach to smoother, healthier, more radiant-looking skin."
        />
      </div>
    </>
  );
}

export const revalidate = 3600;
