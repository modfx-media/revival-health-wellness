"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { ZENOTI } from "@/lib/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function OndaProHero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-revival-dark text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(201,169,110,0.22),transparent_42%),radial-gradient(circle_at_88%_78%,rgba(138,90,43,0.18),transparent_40%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-36 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-40">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-revival-cream/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-revival-gold">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/aesthetics/"
                  className="transition-colors hover:text-revival-gold"
                >
                  Aesthetics
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-revival-cream/85">ONDA Pro</li>
            </ol>
          </nav>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-tagline text-[0.68rem] text-revival-gold"
          >
            Coolwaves body contouring
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
            className="mt-5 max-w-xl font-heading text-[2.35rem] leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.45rem]"
          >
            ONDA Pro body contouring in{" "}
            <span className="italic text-revival-gold">Las Vegas</span> and
            Summerlin
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-revival-cream/78 sm:text-lg"
          >
            Revival Health and Wellness offers personalized ONDA Pro Las Vegas
            consultations for patients exploring non-surgical body contouring
            and cellulite treatment. Care is planned around your anatomy, your
            goals, and applicable U.S. labeling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={ZENOTI}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-revival-gold to-[#8a5a2b] px-8 py-4 text-sm font-medium text-revival-dark shadow-[0_18px_50px_-18px_rgba(201,169,110,0.8)] transition-transform duration-300 hover:scale-[1.02]"
            >
              Book Your Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#before-after"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 text-sm font-light text-white transition-colors duration-300 hover:border-revival-gold hover:text-revival-gold"
            >
              View Aura 3D progress
            </a>
          </motion.div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm font-light text-revival-cream/70">
            <MapPin className="h-4 w-4 text-revival-gold" />
            Henderson / Southwest and Summerlin / Northwest
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -inset-4 rounded-[2.4rem] border border-revival-gold/20" />
          <div className="relative overflow-hidden rounded-[2rem] border border-revival-gold/25 bg-black shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)]">
            <Image
              src="/images/octopro-onda/octopro-onda-1.webp"
              alt="ONDA Pro Coolwaves treatment session at Revival Health and Wellness"
              width={2706}
              height={3607}
              priority
              sizes="(min-width: 1024px) 42vw, 92vw"
              className="h-[28rem] w-full object-cover object-center sm:h-[34rem]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6">
              <p className="text-tagline text-[0.62rem] text-revival-gold">
                Personalized protocol
              </p>
              <p className="mt-2 font-heading text-2xl text-white">
                Three handpieces. One clinical plan.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
