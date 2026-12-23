"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GoldItalic, OndaEyebrow, OndaHeading } from "@/components/onda-pro/editorial";

const EASE = [0.22, 1, 0.36, 1] as const;

const CONCERNS = [
  {
    eyebrow: "01",
    title: "After weight loss",
    body: "Body contouring after weight loss often starts with questions about remaining contour and cellulite appearance. A provider reviews tissue quality, goals, and whether ONDA Pro is clinically suitable under U.S. labeling.",
    image: "/images/octopro-onda/octopro-4.jpeg",
    alt: "Consultation setting for body contouring after weight loss",
  },
  {
    eyebrow: "02",
    title: "After pregnancy or with aging",
    body: "Pregnancy and aging can change how the abdomen, flanks, and thighs look and feel. The consultation focuses on realistic options, including cellulite treatment in Las Vegas when that is the concern being discussed.",
    image: "/images/octopro-onda/octopro-2.jpg",
    alt: "ONDA Pro session planned around postpartum or age-related contour concerns",
  },
  {
    eyebrow: "03",
    title: "Despite consistent exercise",
    body: "Some patients train and eat carefully and still want a more refined silhouette. ONDA Pro may be discussed as part of non-surgical body contouring in Las Vegas, never as a substitute for nutrition, movement, or medical weight care.",
    image: "/images/octopro-onda/octopro-machine.webp",
    alt: "ONDA Pro device used in personalized body sculpting plans",
  },
] as const;

export default function OndaProConcerns() {
  return (
    <section
      id="concerns"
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
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6">
            <OndaEyebrow>Primary concerns</OndaEyebrow>
          </div>
          <OndaHeading className="text-center">
            Three conversations we hear{" "}
            <GoldItalic>most often</GoldItalic>
          </OndaHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
            Patients come to Revival for body sculpting in Summerlin and across
            Las Vegas with different histories. The plan is always individual.
            U.S. intended uses for ONDA Pro are therapeutic tissue heating and
            temporary improvement in the appearance of cellulite.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {CONCERNS.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-revival-gold/15 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-revival-gold/40 hover:shadow-[0_30px_80px_-30px_rgba(15,15,15,0.35)]"
            >
              <span
                aria-hidden
                className="absolute inset-x-8 top-0 z-10 h-px origin-left scale-x-0 bg-gradient-to-r from-revival-gold via-revival-gold/70 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="relative h-56 overflow-hidden bg-revival-dark">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-revival-dark/55 to-transparent" />
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-revival-dark text-revival-gold">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden
                    className="font-heading text-3xl italic leading-none text-revival-gold/50 sm:text-4xl"
                  >
                    {item.eyebrow}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-xl leading-tight text-revival-dark sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-revival-charcoal/75">
                  {item.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
