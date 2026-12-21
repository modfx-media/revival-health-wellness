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
  "K-Luxe at Revival Health and Wellness pairs XERF with the Ultra Laser MD. XERF firms the deeper skin. Ultra refreshes tone, texture, and brightness. Book a consultation in Las Vegas.";

export async function generateMetadata() {
  const fallback = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    images: ["/images/k-luxe/k-luxe-banner.png"],
  });
  return cmsPageMetadata(fallback);
}

const BENEFITS = [
  {
    title: "A brighter surface",
    text: "Ultra renews the outer layers. Many people notice smoother texture, more even tone, and a healthier glow within days.",
    icon: "sparkles" as const,
  },
  {
    title: "Firmer support",
    text: "XERF uses gentle heat in the deeper skin to support the structure that keeps the face and neck looking firm.",
    icon: "target" as const,
  },
  {
    title: "Results that keep building",
    text: "Your skin keeps making collagen for months after treatment, so firmness continues to develop after the glow appears.",
    icon: "timer" as const,
  },
];

const BEFORE_AFTERS = [
  {
    src: "/images/k-luxe/ba-patient-01-three-quarter.jpg",
    alt: "K-Luxe before and after, three-quarter view, 4 weeks after 2 treatments",
    caption: "Three-quarter view. 4 weeks after 2 treatments.",
    width: 1201,
    height: 628,
  },
  {
    src: "/images/k-luxe/ba-patient-01-front.jpg",
    alt: "K-Luxe before and after, front view, 4 weeks after 2 treatments",
    caption: "Front view. 4 weeks after 2 treatments.",
    width: 1201,
    height: 628,
  },
  {
    src: "/images/k-luxe/ba-patient-02-left.jpg",
    alt: "K-Luxe before and after, left profile, 4 weeks after 1 treatment",
    caption: "Left profile. 4 weeks after 1 treatment.",
    width: 1201,
    height: 628,
  },
  {
    src: "/images/k-luxe/ba-patient-02-right.jpg",
    alt: "K-Luxe before and after, right profile, 4 weeks after 1 treatment",
    caption: "Right profile. 4 weeks after 1 treatment.",
    width: 2401,
    height: 1255,
  },
  {
    src: "/images/k-luxe/ba-patient-03.jpg",
    alt: "K-Luxe before and after, profile, 6 weeks after 1 treatment",
    caption: "Profile. 6 weeks after 1 treatment.",
    width: 1201,
    height: 628,
  },
  {
    src: "/images/k-luxe/ba-patient-04.jpg",
    alt: "K-Luxe before and after, profile, 8 weeks after 1 treatment",
    caption: "Profile. 8 weeks after 1 treatment.",
    width: 1201,
    height: 628,
  },
];

const FAQS = [
  {
    question: "What is K-Luxe?",
    answer:
      "K-Luxe is a treatment at Revival that uses XERF and the Ultra Laser MD in one appointment. XERF works in the deeper skin for firmness. Ultra works on the surface for tone, texture, and brightness.",
  },
  {
    question: "Why use XERF and Ultra together?",
    answer:
      "Skin changes at more than one level. The surface can look dull, uneven, or rough while the deeper support softens. XERF treats that deeper support. Ultra refreshes the skin you see. Your provider will tell you if you need both, or only one.",
  },
  {
    question: "Who is a good candidate?",
    answer:
      "K-Luxe is for adults with mild to moderate skin laxity who also want brighter, smoother, more even-looking skin. We look at your skin in the consultation and set expectations for your face and goals.",
  },
  {
    question: "Does K-Luxe hurt?",
    answer:
      "Most people find it tolerable. You feel warmth during XERF, and some mild prickling during Ultra. In the manufacturer clinical study, average discomfort for both treatments was 2.66 out of 10. Numbing is not required. We can use a topical between the two steps if you want extra comfort.",
  },
  {
    question: "How long is the appointment?",
    answer:
      "Plan on about 90 minutes, depending on the area and whether numbing is used. Ultra adds about 15 to 25 minutes after XERF.",
  },
  {
    question: "Is there downtime?",
    answer:
      "Expect redness, mild swelling, and a rough, sandpaper-like texture for about 2 to 3 days. Many people look close to usual the next day and return to their routine. Your provider will give you aftercare for your skin.",
  },
  {
    question: "When will I see a change?",
    answer:
      "Many people notice a brighter, smoother glow within days. Firmness builds over the following 1 to 3 months as new collagen forms. Individual results vary.",
  },
  {
    question: "How many treatments will I need?",
    answer:
      "Most people start with two treatments. Your provider sets the spacing and a maintenance plan for your skin.",
  },
  {
    question: "Can I have XERF without Ultra?",
    answer:
      "Yes. If firmness is the only concern, XERF can be scheduled on its own. We decide that with you after looking at your skin.",
  },
  {
    question: "Can I wear makeup or exercise afterward?",
    answer:
      "Follow the aftercare we give you. Most people return to normal activities right away and wait to wear makeup until the skin surface has settled.",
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
        eyebrow="K-Luxe"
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
        description="Firm the deeper skin with XERF, then refresh tone, texture, and brightness with the Ultra Laser MD. We plan both around your skin."
        gallery={["/images/k-luxe/k-luxe-banner.png"]}
        galleryAlts={[
          "A K-Luxe treatment with the handpiece resting on the cheek",
        ]}
        compact
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Your treatment
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Firmness underneath. Clearer skin on the surface.
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                K-Luxe is for skin that has lost firmness and also looks dull, uneven, or rough. XERF works deeper, where collagen and elastin support the face and neck. The Ultra Laser MD then treats the surface you see in the mirror.
              </p>
              <p>
                You do not have to choose between firmer skin and a brighter complexion. We look at both in the consultation and tell you whether K-Luxe, Ultra, or{" "}
                <Link href="/xerf/" className="text-revival-gold underline-offset-4 hover:underline">
                  XERF on its own
                </Link>{" "}
                fits your skin.
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-revival-gold/20 bg-revival-cream p-8 sm:p-10">
            <Image
              src="/images/k-luxe/k-luxe-logo.png"
              alt="K-Luxe by Cynosure Lutronic"
              width={2120}
              height={747}
              className="mx-auto h-auto w-full max-w-[220px]"
            />
            <Image
              src="/images/k-luxe/cynosure-lutronic-logo.png"
              alt="Cynosure Lutronic"
              width={762}
              height={339}
              className="mx-auto mt-6 h-auto w-full max-w-[240px]"
            />
            <p className="mt-6 text-sm font-light leading-relaxed text-revival-charcoal/80">
              Both devices are made by Cynosure Lutronic. At Revival, we use them together when your skin needs firmness and a clearer surface.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-revival-charcoal/85">
              <li>XERF: radiofrequency for deeper firmness</li>
              <li>Ultra Laser MD: 1927 nm laser for tone, texture, and brightness</li>
              <li>No needles and no surgery</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <Image
              src="/images/k-luxe/k-luxe-wide-logo.png"
              alt="K-Luxe by Cynosure Lutronic"
              width={1688}
              height={541}
              className="h-auto w-full max-w-[220px]"
            />
            <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              What is K-Luxe?
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              XERF and Ultra in one appointment
            </h2>
            <div className="mt-8 grid gap-4">
              <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">XERF</p>
                <h3 className="mt-3 font-heading text-2xl text-revival-dark">Builds the foundation</h3>
                <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                  Works deep beneath the surface to firm and restore the support your skin has lost over time.
                </p>
              </article>
              <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">Ultra</p>
                <h3 className="mt-3 font-heading text-2xl text-revival-dark">Smooths the surface</h3>
                <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                  Gently renews the outermost layers for brighter, smoother, more even-looking skin.
                </p>
              </article>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.5rem] border border-revival-gold/15 bg-white">
            <Image
              src="/images/k-luxe/pillow-hd.jpg"
              alt="A black satin pillow, used to show how XERF supports the skin underneath and Ultra smooths the surface"
              width={1528}
              height={1030}
              quality={100}
              sizes="(max-width: 1024px) 90vw, 560px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <PillarsGrid
        eyebrow="What you can expect"
        heading="Three ways K-Luxe can help your skin"
        intro="The glow shows up first. Firmness keeps building after you leave. Individual results vary, and your provider will talk through what is realistic for you."
        pillars={BENEFITS}
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            Why both
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Your skin ages at the surface and underneath.
          </h2>
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white">
              <Image
                src="/images/k-luxe/skin-layers.jpg"
                alt="Illustration of skin layers, with a treatment handpiece at the surface and collagen fibers underneath"
                width={1672}
                height={941}
                className="h-auto w-full object-contain"
              />
            </figure>
            <div className="grid gap-6">
              <article className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8">
                <h3 className="font-heading text-2xl text-revival-dark">The surface</h3>
                <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                  Sun and time leave the outer layers dull, uneven, and rough. You may see brown spots, visible pores, fine texture, and less glow. Ultra is the step that treats this layer.
                </p>
              </article>
              <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8">
                <h3 className="font-heading text-2xl text-revival-dark">The support underneath</h3>
                <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                  Deeper down, collagen and elastin decline with age. Skin loses support, and the jawline and neck can look softer. XERF is the step that treats this layer.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Image
              src="/images/k-luxe/k-luxe-wide-logo.png"
              alt="K-Luxe by Cynosure Lutronic"
              width={1688}
              height={541}
              className="h-auto w-full max-w-[240px]"
            />
            <h2 className="mt-6 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Structure and surface, treated together.
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              No needles and no surgery. XERF and Ultra work as a pair when your skin needs both firmness and a clearer surface.
            </p>
            <div className="mt-8 grid gap-4">
              <article className="rounded-[1.5rem] border border-revival-gold/20 bg-revival-cream p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">XERF first</p>
                <h3 className="mt-2 font-heading text-xl text-revival-dark">Firm the deeper support</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                  Radiofrequency heat works in the deeper skin, where collagen and elastin support the face and neck.
                </p>
              </article>
              <article className="rounded-[1.5rem] border border-revival-gold/20 bg-white p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">Ultra next</p>
                <h3 className="mt-2 font-heading text-xl text-revival-dark">Refresh the surface</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                  The 1927 nm laser treats tone, texture, and brightness in the same appointment.
                </p>
              </article>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <Image
              src="/images/k-luxe/xerf-ultra-device.png"
              alt="XERF and Ultra shown together as the two devices used in K-Luxe"
              width={937}
              height={2200}
              className="mx-auto h-auto max-h-[640px] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            XERF alone or K-Luxe
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            What Ultra adds to your visit
          </h2>
          <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            XERF on its own is for firmness. K-Luxe keeps that firming step and adds Ultra in the same appointment, which takes about 15 to 25 minutes more.
          </p>
          <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-revival-gold/20 bg-white">
            <div className="grid grid-cols-[1.3fr_0.85fr_0.85fr] border-b border-revival-gold/15 bg-revival-cream px-5 py-4 text-sm font-medium text-revival-dark sm:px-8">
              <p>What you may notice</p>
              <p>XERF alone</p>
              <p>K-Luxe</p>
            </div>
            {[
              ["Firmer, tighter-looking skin", "Yes", "Yes"],
              ["Brighter, less tired-looking skin", "No", "Yes"],
              ["Smoother texture and the look of pores", "No", "Yes"],
              ["More even tone", "No", "Yes"],
              ["When a change shows", "Firming builds over 1 to 3 months", "A glow within days, then firming over 1 to 3 months"],
              ["Time in the chair", "About 30 to 60 minutes", "About 15 to 25 minutes more"],
              ["Downtime", "Minimal redness", "About 2 to 3 days of mild redness, swelling, or rough texture"],
            ].map((row) => (
              <div
                key={row[0]}
                className="grid grid-cols-[1.3fr_0.85fr_0.85fr] border-b border-revival-gold/10 px-5 py-4 text-sm font-light text-revival-charcoal/85 last:border-b-0 sm:px-8"
              >
                <p>{row[0]}</p>
                <p>{row[1]}</p>
                <p>{row[2]}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-revival-charcoal/70">
            Firming is described through soft tissue coagulation. Time in the chair is longer if topical numbing is used. Individual results and downtime vary.
          </p>
        </div>
      </section>

      <section className="bg-revival-warm-white pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream px-6 py-8 sm:px-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Take-home guides
            </p>
            <h2 className="mt-3 font-heading text-2xl text-revival-dark sm:text-3xl">
              Read more before your visit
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
              See XERF and Ultra in a K-Luxe visit
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
              A short look at the two steps we use when your skin needs both firmness and a clearer surface.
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
                How treatment works
              </p>
              <h2 className="mt-4 font-heading text-3xl text-revival-dark sm:text-4xl">
                Two steps. XERF first, then Ultra.
              </h2>
            </div>
            <Image
              src="/images/k-luxe/k-luxe-small-wide-logo.png"
              alt="K-Luxe by Cynosure Lutronic"
              width={549}
              height={187}
              className="h-auto w-full max-w-[180px]"
            />
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-6 sm:p-8">
              <div className="flex h-72 items-end justify-center sm:h-80">
                <Image
                  src="/images/k-luxe/xerf-device.png"
                  alt="The XERF device used for the firming step of K-Luxe"
                  width={450}
                  height={1062}
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">XERF</p>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark">Deep structural firming</h3>
              <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                XERF sends radiofrequency energy into shallow, middle, and deep layers of the skin. The gentle heat supports collagen. Cooling at the surface and temperature monitoring help keep the treatment comfortable.
              </p>
            </article>
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-6 sm:p-8">
              <div className="flex h-72 items-end justify-center sm:h-80">
                <Image
                  src="/images/k-luxe/ultra-device.png"
                  alt="The Ultra Laser MD device used for tone, texture, and brightness"
                  width={818}
                  height={1500}
                  className="h-full w-auto object-contain"
                />
              </div>
              <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">Ultra</p>
              <h3 className="mt-3 font-heading text-2xl text-revival-dark">Surface renewal and radiance</h3>
              <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85">
                Ultra is a 1927 nm laser. It treats thousands of microscopic spots in the outer layers, so dull surface cells can be replaced by brighter, smoother skin. It does not remove the outer layer the way a traditional resurfacing laser does. The manufacturer indicates it for soft-tissue coagulation, actinic keratosis, and benign pigment such as age spots, sunspots, and freckles. It can be used on all skin types, all year.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            Your visit
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Before, during, and after
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8">
              <h3 className="font-heading text-2xl text-revival-dark">Before</h3>
              <ul className="mt-5 space-y-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                <li>We may suggest a skincare routine for a few weeks beforehand.</li>
                <li>Avoid direct sun and tanning beds, and wear sunscreen daily.</li>
                <li>Drink water in the days before, and limit alcohol and caffeine.</li>
                <li>Arrive with clean skin, free of makeup, serums, creams, and oils.</li>
                <li>Tell us about medications, products, and recent treatments.</li>
              </ul>
            </article>
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8">
              <h3 className="font-heading text-2xl text-revival-dark">During</h3>
              <ul className="mt-5 space-y-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                <li>XERF comes first. You feel warm, gentle heat while cooling keeps the surface comfortable.</li>
                <li>Ultra follows. You may feel warmth or a light prickling.</li>
                <li>Cooled air or a topical can be used if you want more comfort.</li>
                <li>There are no needles and no anesthesia.</li>
              </ul>
            </article>
            <article className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8">
              <h3 className="font-heading text-2xl text-revival-dark">After</h3>
              <ul className="mt-5 space-y-3 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                <li>Your visit can finish with a nourishing ampoule and a cooling B.E. face and neck mask.</li>
                <li>Use the gentle products we recommend. Skip harsh products until the surface has renewed.</li>
                <li>Wear sunscreen every day. Avoid sun and tanning beds.</li>
                <li>Keep your follow-up visit so we can see how your skin is responding.</li>
              </ul>
            </article>
          </div>
          <div className="mt-10 grid items-center gap-8 rounded-[1.75rem] border border-revival-gold/20 bg-white p-6 sm:grid-cols-2 sm:p-10">
            <div className="flex items-center justify-center">
              <Image
                src="/images/k-luxe/be-mask-hd.png"
                alt="B.E. replenishing face and neck mask"
                width={830}
                height={730}
                quality={100}
                sizes="(max-width: 640px) 70vw, 280px"
                className="h-auto w-full max-w-[280px] object-contain"
              />
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/images/k-luxe/ampoules-hd.png"
                alt="LaseMD skincare ampoules"
                width={730}
                height={566}
                quality={100}
                sizes="(max-width: 640px) 70vw, 280px"
                className="h-auto w-full max-w-[280px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              After treatment
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              What the days and months can look like
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                On treatment day, skin looks flushed and feels warm, like a mild sunburn. Over the next 1 to 3 days, mild redness or swelling settles. The surface can feel rough, like fine sandpaper, as older cells shed.
              </p>
              <p>
                That roughness usually eases within 2 to 3 days, and many people look close to usual the next day. In the following weeks the complexion often looks brighter and smoother. Firmness keeps building for 1 to 3 months as new collagen forms. Timing varies with your skin and the settings we use.
              </p>
            </div>
          </div>
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Clinical study
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              What the K-Luxe study reported
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                Cynosure Lutronic sponsored a small clinical study of 10 women, ages 38 to 63, with mild to moderate sun damage and loose skin on the lower face and neck. They had two K-Luxe treatments, three months apart. Nine of the ten completed the study.
              </p>
              <p>
                At 90 days, every patient who completed the study was satisfied, and every one had improved texture and tone. Most rated their overall appearance as improved. No serious side effects were reported, and mild effects resolved on their own. This was a small study. It is not a promise of your result.
              </p>
            </div>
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
              Photos from treatment
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
              These photos show K-Luxe, XERF plus Ultra. They are not Revival patients. Individual results vary.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {BEFORE_AFTERS.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="h-auto w-full object-contain"
                />
                <figcaption className="px-5 py-4 text-sm font-light text-revival-charcoal/75">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Image
            src="/images/k-luxe/k-luxe-wide-logo.png"
            alt="K-Luxe by Cynosure Lutronic"
            width={1688}
            height={541}
            className="mb-6 h-auto w-full max-w-[220px]"
          />
          <h2 className="font-heading text-2xl text-revival-dark sm:text-3xl">
            A note on the devices
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/80 sm:text-base">
            In the US, the XERF radiofrequency system is intended for dermatologic and general surgical procedures for electrocoagulation and hemostasis. Skin tightening describes the tightening that occurs through soft tissue coagulation. The Ultra Laser MD is indicated for procedures that need soft-tissue coagulation, treatment of actinic keratosis, and treatment of benign pigment such as age spots, sunspots, and freckles. Your provider decides whether treatment is right for you.
          </p>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <RelatedServices
        items={[
          {
            label: "XERF Skin Tightening",
            href: "/xerf/",
            blurb: "Radiofrequency firmness, also available without Ultra.",
          },
          {
            label: "Microneedling",
            href: "/microneedling/",
            blurb: "Another way to work on texture when a laser is not the right first step.",
          },
          {
            label: "CO2 Laser Treatments",
            href: "/co2-laser-treatments/",
            blurb: "A different laser option when your skin needs a more intensive resurfacing plan.",
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 lg:px-8">
        <CTABanner
          title="Ask whether K-Luxe fits your skin."
          subtitle="Book a consultation. We will look at firmness, tone, and pigment and tell you if K-Luxe, Ultra, or XERF alone is the right plan."
        />
      </div>
    </>
  );
}

export const revalidate = 300;
