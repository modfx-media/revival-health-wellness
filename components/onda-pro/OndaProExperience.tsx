"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { GoldItalic, OndaEyebrow, OndaHeading } from "@/components/onda-pro/editorial";

const EASE = [0.22, 1, 0.36, 1] as const;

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

const COMPLEMENTARY = [
  {
    href: "/emsculpt-neo/",
    title: "Emsculpt NEO",
    text: "Muscle strengthening and toning may be discussed alongside contour goals when a provider finds that combination appropriate.",
    cta: "Explore Emsculpt NEO",
  },
  {
    href: "/everesse-rf-skin-tightening-and-rejuvenation/",
    title: "Everesse RF",
    text: "Skin quality conversations sometimes include Everesse RF. Your provider decides whether layering is suitable.",
    cta: "Explore Everesse RF",
  },
  {
    href: "/weight-loss/",
    title: "Medical weight loss",
    text: "If weight change is still in progress, medical weight loss may be the first conversation, with contouring considered later.",
    cta: "Explore weight loss",
  },
] as const;

export default function OndaProExperience() {
  return (
    <section
      id="experience"
      className="relative overflow-clip bg-revival-cream py-14 sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          aria-hidden
          className="absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-revival-gold/15 blur-[140px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6">
              <OndaEyebrow align="left">
                The Revival Body Sculpting Experience
              </OndaEyebrow>
            </div>
            <OndaHeading>
              Beyond Body Contouring. A{" "}
              <GoldItalic>Comprehensive Approach</GoldItalic> to Transformation.
            </OndaHeading>
          </div>
          <p className="text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
            Revival&apos;s medical team evaluates body composition, skin quality,
            muscle tone, and goals before recommending a path. Complementary
            technologies are combined only when clinically appropriate. There is
            no fixed price table on this page, because investment depends on the
            plan built in consultation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-revival-gold/40 hover:shadow-[0_30px_80px_-30px_rgba(15,15,15,0.35)]"
            >
              <span
                aria-hidden
                className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-revival-gold via-revival-gold/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-revival-dark text-revival-gold">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span
                  aria-hidden
                  className="font-heading text-3xl italic leading-none text-revival-gold/50"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl leading-tight text-revival-dark">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/75">
                {pillar.text}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {COMPLEMENTARY.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.07, ease: EASE }}
            >
              <Link
                href={item.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-revival-gold/20 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-revival-gold/50 hover:shadow-[0_30px_80px_-30px_rgba(15,15,15,0.35)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-revival-gold via-revival-gold/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-revival-gold to-revival-gold-light text-revival-dark">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden
                    className="font-heading text-3xl italic leading-none text-revival-gold/50 sm:text-4xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-revival-gold">
                  Complementary
                </p>
                <h3 className="mt-3 font-heading text-xl leading-tight text-revival-dark sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/75">
                  {item.text}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm text-revival-gold">
                  {item.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
