import Image from "next/image";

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
    <section id="concerns" className="relative overflow-hidden bg-revival-cream py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-tagline text-[0.68rem] text-revival-gold">
            Primary concerns
          </p>
          <h2 className="mt-4 font-heading text-3xl leading-[1.12] text-revival-dark sm:text-4xl lg:text-[2.85rem]">
            Three conversations we hear most often
          </h2>
          <p className="mt-5 text-base font-light leading-relaxed text-revival-charcoal/75 sm:text-lg">
            Patients come to Revival for body sculpting in Summerlin and across
            Las Vegas with different histories. The plan is always individual.
            U.S. intended uses for ONDA Pro are therapeutic tissue heating and
            temporary improvement in the appearance of cellulite.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {CONCERNS.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-[1.85rem] border border-revival-gold/15 bg-white shadow-[0_24px_70px_-40px_rgba(15,15,15,0.45)]"
            >
              <div className="relative h-56 overflow-hidden bg-revival-dark">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute left-5 top-5 font-heading text-2xl italic text-revival-gold">
                  {item.eyebrow}
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-heading text-2xl text-revival-dark">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-revival-charcoal/78 sm:text-[0.95rem]">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
