import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    title: "Body composition",
    text: "The team reviews how muscle, fat distribution, and recent weight change affect the areas you want to discuss.",
  },
  {
    title: "Skin quality",
    text: "Texture, firmness, and cellulite appearance are assessed separately from the number on a scale.",
  },
  {
    title: "Muscle tone",
    text: "When muscle support is part of the goal, Emsculpt NEO may be discussed as a complementary option.",
  },
  {
    title: "Personal goals",
    text: "The plan follows what you want to change, what is clinically suitable, and what applicable labeling allows.",
  },
] as const;

export default function OndaProExperience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-revival-cream py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-tagline text-[0.68rem] text-revival-gold">
              The Revival Body Sculpting Experience
            </p>
            <h2 className="mt-4 max-w-3xl font-heading text-3xl leading-[1.12] text-revival-dark sm:text-4xl lg:text-[2.85rem]">
              Beyond Body Contouring. A Comprehensive Approach to Transformation.
            </h2>
          </div>
          <p className="text-base font-light leading-relaxed text-revival-charcoal/75 sm:text-lg">
            Revival&apos;s medical team evaluates body composition, skin quality,
            muscle tone, and goals before recommending a path. Complementary
            technologies are combined only when clinically appropriate. There is
            no fixed price table on this page, because investment depends on the
            plan built in consultation.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-[1.5rem] border border-revival-gold/15 bg-white p-6 shadow-sm"
            >
              <h3 className="font-heading text-xl text-revival-dark">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/75">
                {pillar.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Link
            href="/emsculpt-neo/"
            className="group rounded-[1.5rem] border border-revival-gold/15 bg-revival-dark p-6 text-white transition-colors hover:border-revival-gold/50"
          >
            <p className="text-tagline text-[0.62rem] text-revival-gold">
              Complementary
            </p>
            <h3 className="mt-3 font-heading text-2xl">Emsculpt NEO</h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              Muscle strengthening and toning may be discussed alongside contour
              goals when a provider finds that combination appropriate.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm text-revival-gold">
              Explore Emsculpt NEO
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link
            href="/everesse-rf-skin-tightening-and-rejuvenation/"
            className="group rounded-[1.5rem] border border-revival-gold/15 bg-revival-dark p-6 text-white transition-colors hover:border-revival-gold/50"
          >
            <p className="text-tagline text-[0.62rem] text-revival-gold">
              Complementary
            </p>
            <h3 className="mt-3 font-heading text-2xl">Everesse RF</h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              Skin quality conversations sometimes include Everesse RF. Your
              provider decides whether layering is suitable.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm text-revival-gold">
              Explore Everesse RF
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link
            href="/weight-loss/"
            className="group rounded-[1.5rem] border border-revival-gold/15 bg-revival-dark p-6 text-white transition-colors hover:border-revival-gold/50"
          >
            <p className="text-tagline text-[0.62rem] text-revival-gold">
              Complementary
            </p>
            <h3 className="mt-3 font-heading text-2xl">Medical weight loss</h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              If weight change is still in progress, medical weight loss may be
              the first conversation, with contouring considered later.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm text-revival-gold">
              Explore weight loss
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
