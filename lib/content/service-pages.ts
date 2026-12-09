import { geoHighlights, getGeoPage } from "@/lib/locations";
import { normalizePath } from "@/lib/cms/url";

/**
 * Copy for the shared ServicePage template.
 * Strings are the current designed page, copied verbatim.
 */
export type ServicePageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: string[];
  /** Empty means the title-based gallery in ServicePage stays in place. */
  gallery: string[];
  expectHeading: string;
  expectBody: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
};

export const DEFAULT_SERVICE_HIGHLIGHTS = [
  "Personalized treatment plans built around your goals",
  "Physician-led, evidence-based protocols",
  "Comfortable, discreet, concierge-level care",
  "In-clinic and telehealth options available",
];

export const SERVICE_PAGE_FRAME = {
  expectHeading: "What to expect",
  expectBody:
    "Our team will guide you through every step, from your initial consultation and personalized plan to treatment and ongoing support. Here's what sets this experience apart:",
  ctaTitle: "Ready to start your revival?",
  ctaSubtitle: "Book a consultation with our medical team and build a plan made for you.",
  ctaPrimaryLabel: "Book a Consultation",
  ctaPrimaryHref: "/contact-us",
} as const;

const IV_HYDRATION: ServicePageContent = {
  eyebrow: "Wellness",
  title: "IV Hydration",
  intro:
    "Discover IV Hydration at Revival Health & Wellness, a personalized, physician-led approach designed to help you look and feel your best.",
  highlights: [...DEFAULT_SERVICE_HIGHLIGHTS],
  gallery: [],
  ...SERVICE_PAGE_FRAME,
};

function frame(): Pick<
  ServicePageContent,
  "expectHeading" | "expectBody" | "ctaTitle" | "ctaSubtitle" | "ctaPrimaryLabel" | "ctaPrimaryHref"
> {
  return { ...SERVICE_PAGE_FRAME };
}

/** Designed defaults for a service or geo path, or null when this template is not used. */
export function servicePageDefaults(path: string): ServicePageContent | null {
  const normalized = normalizePath(path);
  if (normalized === "/iv-hydration") {
    return {
      ...IV_HYDRATION,
      highlights: [...IV_HYDRATION.highlights],
      gallery: [],
    };
  }
  const geo = getGeoPage(normalized.slice(1));
  if (!geo) return null;
  return {
    eyebrow: `${geo.service.eyebrow} · ${geo.city.name}, NV`,
    title: geo.title,
    intro: geo.description,
    highlights: geoHighlights(geo),
    gallery: [],
    ...frame(),
  };
}

function filledText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return value.trim() ? value : null;
}

function textList(value: unknown, read: (entry: unknown) => string | null): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(read)
    .filter((entry): entry is string => Boolean(entry));
}

export type ServicePageCmsFields = {
  eyebrow?: string | null;
  title?: string | null;
  intro?: string | null;
  highlights?: { item?: string | null }[] | string[] | null;
  gallery?: { src?: string | null }[] | string[] | null;
  expectHeading?: string | null;
  expectBody?: string | null;
  ctaTitle?: string | null;
  ctaSubtitle?: string | null;
  ctaPrimaryLabel?: string | null;
  ctaPrimaryHref?: string | null;
};

/** Empty or missing CMS fields keep the designed default. */
export function mergeServicePage(
  defaults: ServicePageContent,
  cms: ServicePageCmsFields | null | undefined,
): ServicePageContent {
  if (!cms) return defaults;
  const highlights = textList(cms.highlights, (entry) => {
    if (typeof entry === "string") return filledText(entry);
    if (entry && typeof entry === "object" && "item" in entry) {
      return filledText((entry as { item?: unknown }).item);
    }
    return null;
  });
  const gallery = textList(cms.gallery, (entry) => {
    if (typeof entry === "string") return filledText(entry);
    if (entry && typeof entry === "object" && "src" in entry) {
      return filledText((entry as { src?: unknown }).src);
    }
    return null;
  });
  return {
    eyebrow: filledText(cms.eyebrow) ?? defaults.eyebrow,
    title: filledText(cms.title) ?? defaults.title,
    intro: filledText(cms.intro) ?? defaults.intro,
    highlights: highlights.length ? highlights : defaults.highlights,
    gallery: gallery.length ? gallery : defaults.gallery,
    expectHeading: filledText(cms.expectHeading) ?? defaults.expectHeading,
    expectBody: filledText(cms.expectBody) ?? defaults.expectBody,
    ctaTitle: filledText(cms.ctaTitle) ?? defaults.ctaTitle,
    ctaSubtitle: filledText(cms.ctaSubtitle) ?? defaults.ctaSubtitle,
    ctaPrimaryLabel: filledText(cms.ctaPrimaryLabel) ?? defaults.ctaPrimaryLabel,
    ctaPrimaryHref: filledText(cms.ctaPrimaryHref) ?? defaults.ctaPrimaryHref,
  };
}
