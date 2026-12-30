import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import ServicesGrid from "@/components/home/ServicesGrid";
import ApproachSection from "@/components/home/ApproachSection";
import PhilosophySection from "@/components/home/PhilosophySection";
import SignatureSection from "@/components/home/SignatureSection";
import BodyTransformSection from "@/components/home/BodyTransformSection";
import PricingSection from "@/components/home/PricingSection";
import FinancingSection from "@/components/home/FinancingSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import GalleryCarousel from "@/components/home/GalleryCarousel";
import BlogsSection from "@/components/home/BlogsSection";
import GoogleReviewsSection from "@/components/lp/GoogleReviewsSection";
import CTASection from "@/components/home/CTASection";
import PlanOfferSection from "@/components/home/PlanOfferSection";
import ProviderSnippetSection from "@/components/home/ProviderSnippetSection";
import ContactFormSection from "@/components/home/ContactFormSection";
import MapSection from "@/components/layout/MapSection";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { getDisplayedGoogleReviews } from "@/lib/google-reviews";

export async function generateMetadata() {
  const fallback = buildMetadata({
  title: "Las Vegas Weight & Aesthetics",
  description:
    "Revival Health and Wellness offers weight loss, hormone therapy, sexual wellness, and aesthetics in Las Vegas, with clinics serving Henderson.",
  path: "/",
});
  return cmsPageMetadata(fallback);
}

export default async function Home() {
  const { reviews, meta } = await getDisplayedGoogleReviews();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([{ name: "Home", path: "/" }]),
          ),
        }}
      />
      <HeroSection
        reviewRating={meta.rating}
        reviewCount={meta.reviewCount}
        reviewsUrl={meta.reviewsUrl}
      />
      <MarqueeStrip />
      <ServicesGrid />
      <PhilosophySection reviewCount={meta.reviewCount} />
      <ApproachSection />
      <SignatureSection />
      <BodyTransformSection />
      <ProviderSnippetSection />
      <FinancingSection />
      <WhyChooseSection />
      <GalleryCarousel />
      <PricingSection />
      <BlogsSection />
      <GoogleReviewsSection reviews={reviews} meta={meta} />
      <CTASection />
      <PlanOfferSection />
      <ContactFormSection />
      <MapSection />
    </>
  );
}

export const revalidate = 3600;
