"use client";

import PageHero from "@/components/ui/PageHero";
import { ZENOTI } from "@/lib/content/home";

export default function OndaProHero() {
  return (
    <PageHero
      compact
      eyebrow="Aesthetics · Body Contouring"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Aesthetics", href: "/aesthetics/" },
        { label: "ONDA Pro" },
      ]}
      title={
        <>
          ONDA Pro body contouring in{" "}
          <span className="relative inline-block italic text-revival-gold">
            Las Vegas
            <span
              aria-hidden
              className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-revival-gold to-transparent"
            />
          </span>{" "}
          and Summerlin
        </>
      }
      description="Revival Health and Wellness offers personalized ONDA Pro Las Vegas consultations for patients exploring non-surgical body contouring and cellulite treatment. Care is planned around your anatomy, your goals, and applicable U.S. labeling."
      gallery={[
        "/images/octopro-onda/octopro-onda-1.webp",
        "/images/octopro-onda/octopro-machine.webp",
      ]}
      galleryAlts={[
        "ONDA Pro Coolwaves treatment session at Revival Health and Wellness",
        "ONDA Pro device used for personalized body contouring consultations",
      ]}
      primary={{ label: "Book $50 Deposit Consultation", href: ZENOTI, external: true }}
      secondary={{ label: "View Aura 3D progress", href: "#before-after" }}
    />
  );
}
