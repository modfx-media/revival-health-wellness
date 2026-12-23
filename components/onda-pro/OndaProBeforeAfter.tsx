import Image from "next/image";
import { GoldItalic, OndaEyebrow, OndaHeading } from "@/components/onda-pro/editorial";

export default function OndaProBeforeAfter() {
  return (
    <section
      id="before-after"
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
            <OndaEyebrow>Before and after</OndaEyebrow>
          </div>
          <OndaHeading className="text-center">
            <GoldItalic>Aura 3D</GoldItalic> progress, documented with dates
          </OndaHeading>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-revival-charcoal/80 sm:text-lg">
            This facial comparison was captured with Aura 3D imaging. The first
            scan is dated 07/06/2026 at 11:56 AM. The follow-up scan is dated
            11/02/2026 at 12:29 PM. Individual results may vary.
          </p>
        </div>

        <figure className="mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-revival-gold/20 bg-white p-2 shadow-xl sm:p-3">
            <Image
              src="/images/onda-pro/aura-before-after.png"
              alt="Aura 3D before and after facial imaging. Before Treatment 07/06/2026, 11:56 AM. After Treatment 11/02/2026, 12:29 PM."
              width={2420}
              height={1467}
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full rounded-[1.25rem]"
            />
          </div>
          <figcaption className="mt-5 text-center text-sm font-light text-revival-charcoal/70">
            Before Treatment 07/06/2026, 11:56 AM. After Treatment 11/02/2026,
            12:29 PM. Aura 3D scan. Individual results may vary.
          </figcaption>
        </figure>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {[
            {
              title: "Aura 3D",
              text: "Revival already offers Aura 3D facial imaging for objective progress tracking when a facial comparison is part of the visit.",
            },
            {
              title: "Styku",
              text: "Styku 3D body scanning is already offered in Revival weight-loss care and can support body composition conversations when indicated.",
            },
            {
              title: "Clinical review",
              text: "Photos and scans support the conversation. They do not replace a provider assessment, and they are never a guarantee of outcome.",
            },
          ].map((card, index) => (
            <article
              key={card.title}
              className="rounded-[1.75rem] border border-revival-gold/15 bg-white p-7 shadow-sm"
            >
              <span
                aria-hidden
                className="font-heading text-2xl italic text-revival-gold/50"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-xl text-revival-dark">
                {card.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-charcoal/75">
                {card.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
