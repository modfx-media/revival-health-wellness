import Image from "next/image";
import type { TreatmentView } from "@/components/onda-pro/content";

export const SILHOUETTE_SIZE = { width: 642, height: 2000 } as const;

const SILHOUETTES: Record<
  TreatmentView,
  { src: string; alt: string }
> = {
  front: {
    src: "/images/onda-pro/silhouette-front.webp",
    alt: "Front view treatment-area silhouette",
  },
  back: {
    src: "/images/onda-pro/silhouette-back.webp",
    alt: "Back view treatment-area silhouette",
  },
};

export default function OndaProBodySilhouette({ view }: { view: TreatmentView }) {
  const art = SILHOUETTES[view];

  return (
    <Image
      src={art.src}
      alt={art.alt}
      width={SILHOUETTE_SIZE.width}
      height={SILHOUETTE_SIZE.height}
      unoptimized
      sizes="(max-width: 1024px) 240px, 280px"
      className="mx-auto h-auto w-full select-none"
    />
  );
}
