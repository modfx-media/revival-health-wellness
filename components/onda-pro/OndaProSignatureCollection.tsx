"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const SUMMARY = [
  { name: "ULTIMATE", line: "Lift & Firm" },
  { name: "SCULPT", line: "Define & Contour" },
  { name: "RENEW", line: "Resurface & Rejuvenate" },
] as const;

const COLLECTIONS = [
  {
    eyebrow: "ONDA PRO + EVERESSE",
    title: "Revival Ultimate",
    tagline: "The Ultimate Skin Tightening Experience",
    body: "A powerful combination of microwave and monopolar radiofrequency technologies designed to improve skin firmness, address laxity, and refine natural contours.",
    href: "/everesse-rf-skin-tightening-and-rejuvenation/",
    cta: "Explore Everesse RF",
  },
  {
    eyebrow: "ONDA PRO + EMSCULPT NEO",
    title: "Revival Sculpt",
    tagline: "Redefine. Strengthen. Sculpt.",
    body: "An advanced body contouring experience combining targeted fat reduction, muscle stimulation, and skin firming for a more defined physique.",
    href: "/emsculpt-neo/",
    cta: "Explore Emsculpt NEO",
  },
  {
    eyebrow: "ONDA PRO + FRACTIONAL LASER",
    title: "Revival Renew",
    tagline: "Transform Your Skin From Within",
    body: "A multidimensional approach to skin rejuvenation combining targeted tissue heating with fractional laser resurfacing to improve skin texture, firmness, and overall skin quality.",
    href: "/co2-laser-treatments/",
    cta: "Explore fractional laser",
  },
] as const;

export default function OndaProSignatureCollection() {
  return (
    <section
      id="signature-collection"
      className="relative overflow-clip bg-revival-warm-white py-14 sm:py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          aria-hidden
          className="absolute -left-24 top-10 h-[26rem] w-[26rem] rounded-full bg-revival-gold/15 blur-[140px]"
        />
        <span
          aria-hidden
          className="absolute -right-24 bottom-8 h-[22rem] w-[22rem] rounded-full bg-revival-gold/10 blur-[140px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-4xl text-center font-heading text-3xl font-semibold leading-tight text-revival-dark sm:text-4xl lg:text-5xl">
          We offer a combination of three treatments based on your
          individualized goals.
        </p>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[1.75rem] border border-revival-gold/25 bg-[#0D0D0D] px-6 py-10 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] sm:px-10 sm:py-12">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-revival-gold">
            REVIVAL
          </p>
          <h2 className="mt-4 font-heading text-3xl uppercase tracking-[0.08em] text-white sm:text-4xl lg:text-5xl">
            The Signature{" "}
            <span className="bg-gradient-to-r from-[#8a5a2b] via-revival-gold to-[#e8d5b0] bg-clip-text italic text-transparent">
              Collection
            </span>
          </h2>
          <p className="mt-4 font-heading text-lg italic text-revival-gold sm:text-xl">
            Advanced Technology. Artfully Combined.
          </p>

          <div className="mx-auto mt-8 h-px w-full max-w-3xl bg-revival-gold/50" />

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {SUMMARY.map((item) => (
              <div key={item.name}>
                <p className="font-heading text-2xl tracking-[0.12em] text-revival-gold sm:text-3xl">
                  {item.name}
                </p>
                <p className="mt-3 text-base font-light text-white sm:text-lg">
                  {item.line}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 h-px w-full max-w-3xl bg-revival-gold/50" />

          <p className="mx-auto mt-8 max-w-2xl font-heading text-lg italic leading-relaxed text-white sm:text-xl">
            Beyond a single treatment. A personalized transformation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {COLLECTIONS.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.07, ease: EASE }}
              className="flex h-full flex-col rounded-[1.75rem] border border-revival-gold/15 bg-white p-7 shadow-sm sm:p-8"
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-revival-charcoal/55">
                {item.eyebrow}
              </p>
              <h3 className="mt-4 font-heading text-2xl uppercase tracking-[0.04em] text-revival-dark sm:text-[1.7rem]">
                {item.title}
              </h3>
              <p className="mt-2 font-heading text-base italic text-revival-charcoal/80">
                {item.tagline}
              </p>
              <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/75 sm:text-[0.95rem]">
                {item.body}
              </p>
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-2 text-sm text-revival-gold"
              >
                {item.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
