import { cmsPageMetadata } from "@/lib/cms/generateMeta";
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

const TITLE = "Restylane Lip and Smile-Line Filler";
const PATH = "/restylane/";
const DESCRIPTION =
  "Restylane in Las Vegas for lips and smile lines. Hyaluronic acid filler visits are usually under an hour, with volume that can show almost immediately. Book at Revival Health and Wellness.";

export async function generateMetadata() {
  const fallback = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    images: ["/images/derma-filler/dermal-fillers.jpeg"],
  });
  return cmsPageMetadata(fallback);
}

const GOALS = [
  {
    title: "Lips and smile lines",
    text: "Restylane is the original hyaluronic acid gel in the collection. It is formulated to act like the hyaluronic acid your body already makes, and it is used to support the lips and soften smile lines.",
    icon: "sparkles" as const,
  },
  {
    title: "Shape, fullness, and lip lines",
    text: "Lip treatment can add fullness, define the border and Cupid’s bow, even out asymmetry, or soften vertical lines around the mouth. The gel is chosen for how much structure and movement you want.",
    icon: "smile" as const,
  },
  {
    title: "A short appointment",
    text: "Most Restylane visits last less than an hour. Added volume can be seen almost immediately. Swelling is common for a few days while the filler settles.",
    icon: "timer" as const,
  },
];

const FAQS = [
  {
    question: "What is Restylane?",
    answer:
      "Restylane is a hyaluronic acid dermal filler. Hyaluronic acid is a sugar naturally found in skin that helps with hydration and fullness. The original Restylane gel is used for lips and smile lines.",
  },
  {
    question: "When will I see a change?",
    answer:
      "Most people see added volume almost immediately. The area can look fuller than the final result for a few days because of swelling.",
  },
  {
    question: "Which Restylane is used in the lips?",
    answer:
      "Classic Restylane supports the lips and smile lines. Lip plans may also use Restylane-L, Restylane Silk, or Restylane Kysse when the goal is lip augmentation, lip lines, or a gel that moves with expression. Your injector chooses during the consultation.",
  },
  {
    question: "How should I care for my lips afterward?",
    answer:
      "A cold compress can ease swelling. Skip strenuous exercise, excess heat, and sun for the first 24 hours. If you get cold sores, tell your injector before treatment. Avoid aspirin, ibuprofen, St. John’s wort, and high-dose vitamin E around the visit unless your provider says otherwise, because they can increase bruising.",
  },
  {
    question: "Who should not be treated?",
    answer:
      "Restylane is not for people with severe allergies that required hospital care, an allergy to lidocaine or to the gram-positive bacterial proteins used to make hyaluronic acid, or a bleeding disorder. Use in pregnancy or while breastfeeding has not been studied. Treatment is postponed over sores, rashes, or infection until the skin has healed.",
  },
];

export default function RestylanePage() {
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
              { name: "Restylane", path: PATH },
            ]),
            faqSchema(FAQS),
          ]),
        }}
      />

      <PageHero
        eyebrow="Skin · Restylane"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Aesthetics", href: "/aesthetics/" },
          { label: "Skin", href: "/skin/" },
          { label: "Restylane" },
        ]}
        title={
          <>
            <span className="relative inline-block italic text-revival-gold">
              Restylane
              <span
                aria-hidden
                className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-revival-gold to-transparent"
              />
            </span>{" "}
            for lips and smile lines
          </>
        }
        description="A hyaluronic acid filler for lips and smile lines. Visits are usually under an hour, and the added volume can be seen almost immediately."
        gallery={["/images/derma-filler/dermal-fillers.jpeg"]}
        compact
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            The original hyaluronic acid gel
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Support where the lips and smile have lost it.
          </h2>
          <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            <p>
              Restylane has more than 26 years of clinical use. It is a clear hyaluronic acid gel, the same family of sugar your skin already uses for hydration and elasticity. On this page, the focus is the original Restylane gel for lips and smile lines, and lip treatment for fullness, shape, and lines around the mouth.
            </p>
            <p>
              The wider filler menu, including cheeks, chin, and the other Restylane gels, stays on the{" "}
              <Link href="/derma-filler/" className="text-revival-gold underline-offset-4 hover:underline">
                dermal filler
              </Link>{" "}
              page. This page is the one you can open from the skin overview.
            </p>
          </div>
        </div>
      </section>

      <PillarsGrid
        eyebrow="What this visit is for"
        heading="Lips, shape, and the lines that frame a smile"
        intro="Everyone’s lip shape is different. The consultation is where we decide how much fullness, definition, or line-softening makes sense, and which Restylane gel matches that."
        pillars={GOALS}
      />

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
              Smile lines
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
              Why the lips and smile lose support
            </h2>
            <div className="mt-6 space-y-5 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              <p>
                Skin gets thinner with age and holds less fat, so it no longer looks as full or as smooth. Firmness can start to drop in the 20s. Genetics, time, sun, smoking, and stress all play a part. Hyaluronic acid, collagen, and elastin decline, and lines and folds become easier to see.
              </p>
              <p>
                Restylane is a clear hyaluronic acid gel made to act like the hyaluronic acid your body already produces. On the original product, that support is for the lips and smile lines.
              </p>
            </div>
          </div>
          <div className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8 sm:p-10">
            <p className="font-heading text-5xl text-revival-dark">95%</p>
            <p className="mt-4 text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
              Galderma reports that 95% of people treated with Restylane still saw improvement after 18 months. That figure comes from the Restylane instructions for use and Galderma data on file. It is not a promise for every face. Individual results vary.
            </p>
            <p className="mt-6 text-sm font-light leading-relaxed text-revival-charcoal/75">
              Most visits last less than an hour. Added volume can show almost as soon as the gel is placed. Swelling can make the area look fuller than the settled result for a few days.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            Lips
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            What lip treatment is used for
          </h2>
          <p className="mt-6 max-w-3xl text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            The lips page covers fullness, shape, and the lines around the mouth. The gel is chosen for the look you want, including how much the lips need to move.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "Cupid’s bow",
                text: "The double curve of the upper lip. Filler can define that border when it has softened.",
              },
              {
                title: "A more even pout",
                text: "Lips can be uneven from the start, or after a scar or injury. Filler can balance shape and volume.",
              },
              {
                title: "Fullness that still looks like you",
                text: "The aim is a natural size, not a new mouth. Restylane Kysse is the gel made to flex with a smile.",
              },
              {
                title: "Lines around the mouth",
                text: "Vertical lines, sometimes called smoker’s lines or barcode lines, can be softened with filler.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-revival-gold/20 bg-white p-8"
              >
                <h3 className="font-heading text-2xl text-revival-dark">{item.title}</h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            The gels named for lips
          </p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Restylane, Silk, and Kysse
          </h2>
          <p className="mt-6 max-w-3xl text-base font-light leading-relaxed text-revival-charcoal/85 sm:text-lg">
            These are the products the Restylane lips page points to. Cheeks, chin, and the other gels stay on the dermal filler page.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Restylane and Restylane-L",
                text: "The original gel, for support in the lips and smile lines, and for lip enhancement. Restylane-L includes lidocaine.",
              },
              {
                title: "Restylane Silk",
                text: "For lip augmentation and for wrinkles around the mouth.",
              },
              {
                title: "Restylane Kysse",
                text: "For lip augmentation and upper lip lines. It is made to move with expression, so the lips can stay soft when you talk and smile.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-revival-gold/20 bg-revival-cream p-8"
              >
                <h3 className="font-heading text-2xl text-revival-dark">{item.title}</h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/85 sm:text-base">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm font-light leading-relaxed text-revival-charcoal/75">
            In a Galderma phase IV study of Restylane Kysse, 98% of subjects were satisfied with how their lips felt to kiss, 96% said the result looked natural, and 3 in 4 had visibly improved lip texture at 8 weeks. The study treated 59 people. Some had Kysse in the lips only. Others also had Refyne or Defyne in smile lines or marionette lines. Individual results vary.
          </p>
        </div>
      </section>

      <section className="bg-revival-cream py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-revival-gold">
            After the lips
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.1] text-revival-dark sm:text-4xl">
            Aftercare from the lip treatment page
          </h2>
          <ul className="mt-8 space-y-4 text-base font-light leading-relaxed text-revival-charcoal/85">
            <li>Use a cold compress to ease swelling.</li>
            <li>If you get cold sores, tell your injector before the visit. Needle passes in the lip can bring an outbreak back.</li>
            <li>Skip aspirin, ibuprofen, St. John’s wort, and high-dose vitamin E around treatment unless your provider says otherwise. They can increase bruising.</li>
            <li>For the first 24 hours, limit hard exercise, heat, sun, and UV lamps. Those can bring on temporary redness, swelling, or itching.</li>
            <li>Until redness and swelling settle, keep the area away from intense cold or heat, including sun lamps and sunbathing.</li>
            <li>Ask about a follow-up. Your injector’s instructions come first.</li>
          </ul>
        </div>
      </section>

      <section className="bg-revival-warm-white py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl text-revival-dark sm:text-3xl">Important safety information</h2>
          <div className="mt-4 space-y-4 text-sm font-light leading-relaxed text-revival-charcoal/80 sm:text-base">
            <p>
              The Restylane family is indicated for adults over 21. Restylane and Restylane-L are for moderate to severe facial wrinkles and folds, such as smile lines, and for lip enhancement. Silk is for lip augmentation and lines around the mouth. Kysse is for lip augmentation and upper lip lines.
            </p>
            <p>
              Do not use Restylane if you have had a severe allergy that needed hospital care, if you are allergic to lidocaine or to the gram-positive bacterial proteins used to make hyaluronic acid, or if you have a bleeding disorder. Use in pregnancy or while breastfeeding has not been studied. Treatment waits if the skin has a sore, pimple, rash, or infection.
            </p>
            <p>
              Common effects include swelling, redness, pain, bruising, headache, tenderness, lumps, and itching. Tell your injector about medicines that affect bleeding or the immune system, including aspirin and warfarin, and about plans for lasers or chemical peels. Inflammation can show up later, including after an illness, a vaccine, or dental work, and it often settles with care or on its own. Rare risks include infection and injection into a blood vessel, which can cause serious and possibly permanent injury, including vision problems. Full safety information is on{" "}
              <a
                href="https://www.restylaneusa.com/"
                className="text-revival-gold underline-offset-4 hover:underline"
                rel="noopener noreferrer"
              >
                RestylaneUSA.com
              </a>
              . Restylane is a registered trademark of Galderma.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={FAQS} />

      <RelatedServices
        items={[
          {
            label: "Dermal Filler",
            href: "/derma-filler/",
            blurb: "The full filler menu, including the wider Restylane collection for cheeks, chin, and folds.",
          },
          {
            label: "Kybella",
            href: "/kybella/",
            blurb: "A different injectable, used for fullness under the chin rather than lips or smile lines.",
          },
          {
            label: "Botox",
            href: "/botox/",
            blurb: "A neurotoxin for expression lines. Often planned alongside filler, not instead of it.",
          },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14 lg:px-8">
        <CTABanner
          title="Talk through a Restylane plan."
          subtitle="Book a consultation. We will look at your lips and smile lines and tell you whether Restylane is the right gel."
        />
      </div>
    </>
  );
}

export const revalidate = 300;
