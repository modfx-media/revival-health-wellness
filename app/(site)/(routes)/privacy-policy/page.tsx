import { cmsPageMetadata } from "@/lib/cms/generateMeta";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const fallback = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Revival Health & Wellness collects, uses, and protects your personal information.",
  path: "/privacy-policy",
  noIndex: true,
});
  return cmsPageMetadata(fallback);
}

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl text-revival-warm-white">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-revival-cream/60">
        Last updated: {new Date().getFullYear()}
      </p>
      <div className="mt-8 max-w-none space-y-4 text-base font-light leading-relaxed text-revival-cream/85">
        <p>
          This privacy policy describes how Revival Health &amp; Wellness
          (&quot;we&quot;, &quot;us&quot;) collects, uses, and protects the
          information you provide when using our website and services.
        </p>
        <h2 className="pt-4 font-heading text-2xl text-revival-warm-white">
          Information We Collect
        </h2>
        <p>
          We may collect contact details you submit through forms, as well as
          standard analytics and device data. Replace this section with your
          finalized privacy disclosures.
        </p>
        <h2 className="pt-4 font-heading text-2xl text-revival-warm-white">
          How We Use It
        </h2>
        <p>
          We use your information to respond to inquiries, schedule
          appointments, and improve our services. We do not sell your personal
          information.
        </p>
        <h2 className="pt-4 font-heading text-2xl text-revival-warm-white">
          Microsoft Clarity
        </h2>
        <p>
          We partner with Microsoft Clarity and Microsoft Advertising to capture
          how you use and interact with our website through behavioral metrics,
          heatmaps, and session replay to improve and market our
          products/services.
        </p>
        <p>
          Website usage data is captured using first- and third-party cookies
          and other tracking technologies to determine the popularity of
          products/services and online activity.
        </p>
        <p>
          We also use this information for site optimization, fraud/security
          purposes, and advertising.
        </p>
        <p>
          For more information about how Microsoft collects and uses your data,
          visit the Microsoft Privacy Statement at{" "}
          <a
            href="https://privacy.microsoft.com/en-US/privacystatement"
            className="text-revival-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://privacy.microsoft.com/en-US/privacystatement
          </a>
          .
        </p>
        <h2 className="pt-4 font-heading text-2xl text-revival-warm-white">
          Contact
        </h2>
        <p>
          For privacy questions, contact{" "}
          <a
            href="mailto:Southwest@revivalhealthandwellnessgroup.com"
            className="text-revival-gold"
          >
            Southwest@revivalhealthandwellnessgroup.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export const revalidate = 3600;
