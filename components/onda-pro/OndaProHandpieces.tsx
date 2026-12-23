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
    name: "Pocket",
    text: "A smaller handpiece for more focused zones, selected when anatomy and labeling support that choice.",
  },
  {
    name: "Shallow",
    text: "A versatile handpiece used across several body areas after the provider reviews tissue depth and comfort.",
  },
  {
    name: "Deep",
    text: "A handpiece often considered for larger zones such as the thighs, again only when clinically suitable.",
  },
] as const;

export default function OndaProHandpieces() {
  return (
    <section
      id="handpieces"
      className="relative overflow-hidden bg-revival-dark py-16 text-white sm:py-20 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-revival-gold/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-tagline text-[0.68rem] text-revival-gold">
            The platform
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.12] sm:text-4xl lg:text-[2.85rem]">
            Three specialized handpieces. One personalized approach.
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-revival-cream/75 sm:text-lg">
            Providers select handpieces and parameters based on individual
            anatomy, clinical suitability, and applicable U.S. labeling. The
            same device is not used the same way on every patient.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {HANDPIECES.map((piece, index) => (
            <article
              key={piece.name}
              className="rounded-[1.6rem] border border-revival-gold/20 bg-white/[0.03] p-7"
            >
              <p className="font-heading text-sm italic text-revival-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-heading text-2xl">{piece.name}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
                {piece.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6"
            >
              <h3 className="font-heading text-xl text-revival-gold-light">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-revival-cream/72">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
