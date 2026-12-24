"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GoldItalic, OndaEyebrow, OndaHeading } from "@/components/onda-pro/editorial";

const EASE = [0.22, 1, 0.36, 1] as const;

const FEATURES = [
  {
    title: "2.45 GHz Coolwaves",
    text: "ONDA Pro delivers Coolwaves microwave energy at 2.45 GHz, a frequency used to heat tissue while the handpiece stays in contact with the skin.",
  },
  {
    title: "Continuous contact cooling",
    text: "Integrated cooling runs throughout the session to support comfort at the skin surface while deeper tissue is heated.",
  },
  {
    title: "Up to 200 watts of power",
    text: "The platform can deliver up to 200 watts. Power is not a goal in itself. Your provider selects parameters for the area being treated.",
  },
  {
    title: "Real-time temperature feedback",
    text: "Contact sensors and real-time temperature feedback help the provider monitor the session as the handpiece moves.",
  },
] as const;

const HANDPIECES = [
  {
    name: "Pocket Handpiece",
    depth: "Approx. 3 mm",
    subtitle: "Precision firming & lifting",
    text: "Designed for delicate, smaller treatment areas to improve the appearance of skin laxity and enhance natural contours.",
  },
  {
    name: "Shallow Handpiece",
    depth: "Approx. 7 mm",
    subtitle: "Skin tightening & cellulite smoothing",
    text: "Targets superficial fatty tissue and connective tissue to improve the appearance of cellulite, skin firmness, and texture.",
  },
  {
    name: "Deep Handpiece",
    depth: "Approx. 12 mm",
    subtitle: "Targeted fat reduction & body contouring",
    text: "Delivers energy deeper into subcutaneous fatty tissue, targeting localized fat deposits in larger treatment areas.",
  },
] as const;

export default function OndaProHandpieces() {
  return (
    <section
      id="handpieces"
      className="relative overflow-clip bg-revival-dark py-14 text-white sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,169,110,0.18), transparent 70%)",
          }}
          animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full blur-[150px]"
          style={{
            background:
              "radial-gradient(circle, rgba(138,90,43,0.22), transparent 70%)",
          }}
          animate={{ x: [0, -30, 0], y: [0, -24, 0], scale: [1.08, 1, 1.08] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6">
            <OndaEyebrow tone="dark">The platform</OndaEyebrow>
          </div>
          <OndaHeading tone="dark" className="text-center">
            Three handpieces. Three depths.{" "}
            <GoldItalic>Personalized results.</GoldItalic>
          </OndaHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-revival-cream/80 sm:text-lg">
            ONDA Pro utilizes advanced 2.45 GHz Coolwaves® microwave technology
            to deliver targeted energy beneath the skin, with integrated contact
            cooling.
          </p>
        </div>

        <figure className="mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-revival-gold/30 bg-[#F7F1E6] p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:p-3">
            <Image
              src="/images/onda-pro/onda-pro-handpieces.png"
              alt="Revival-branded ONDA Pro Pocket, Shallow, and Deep handpieces with approximate focal depths of 3 mm, 7 mm, and 12 mm."
              width={1536}
              height={1024}
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full rounded-[1.35rem]"
            />
          </div>
        </figure>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-7">
          {HANDPIECES.map((piece, index) => (
            <motion.article
              key={piece.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-revival-gold/40 hover:bg-white/[0.06]"
            >
              <span
                aria-hidden
                className="absolute inset-x-8 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-revival-gold via-revival-gold/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-revival-gold text-revival-dark">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-revival-gold/40 bg-revival-gold/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-revival-gold">
                  {piece.depth}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-xl leading-tight text-white sm:text-2xl">
                {piece.name}
              </h3>
              <p className="mt-2 font-heading text-base italic text-revival-gold-light">
                {piece.subtitle}
              </p>
              <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-revival-cream/75">
                {piece.text}
              </p>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs font-light text-revival-cream/55">
          These are approximate focal depths rather than fixed penetration
          limits.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[1.75rem] border border-revival-gold/15 bg-white/[0.03] px-6 py-6"
            >
              <h3 className="font-heading text-xl text-revival-gold-light">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/75">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
