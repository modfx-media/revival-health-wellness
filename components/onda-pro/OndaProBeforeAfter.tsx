import Image from "next/image";

export default function OndaProBeforeAfter() {
  return (
    <section
      id="before-after"
      className="relative overflow-hidden bg-revival-dark py-16 text-white sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-tagline text-[0.68rem] text-revival-gold">
            Before and after
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.12] sm:text-4xl lg:text-[2.85rem]">
            Aura 3D progress, documented with dates
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-revival-cream/75 sm:text-lg">
            This facial comparison was captured with Aura 3D imaging. The first
            scan is dated 07/06/2026 at 11:56 AM. The follow-up scan is dated
            11/02/2026 at 12:29 PM. Individual results may vary.
          </p>
        </div>

        <figure className="mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-revival-gold/30 bg-black p-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-3">
            <Image
              src="/images/onda-pro/aura-before-after.png"
              alt="Aura 3D before and after facial imaging. Before Treatment 07/06/2026, 11:56 AM. After Treatment 11/02/2026, 12:29 PM."
              width={2420}
              height={1467}
              quality={100}
              unoptimized
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full rounded-[1.25rem]"
            />
          </div>
          <figcaption className="mt-5 text-center text-sm font-light text-revival-cream/65">
            Before Treatment 07/06/2026, 11:56 AM. After Treatment 11/02/2026,
            12:29 PM. Aura 3D scan. Individual results may vary.
          </figcaption>
        </figure>

        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
          <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-heading text-xl text-revival-gold-light">
              Aura 3D
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              Revival already offers Aura 3D facial imaging for objective
              progress tracking when a facial comparison is part of the visit.
            </p>
          </article>
          <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-heading text-xl text-revival-gold-light">
              Styku
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              Styku 3D body scanning is already offered in Revival weight-loss
              care and can support body composition conversations when indicated.
            </p>
          </article>
          <article className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-heading text-xl text-revival-gold-light">
              Clinical review
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
              Photos and scans support the conversation. They do not replace a
              provider assessment, and they are never a guarantee of outcome.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
