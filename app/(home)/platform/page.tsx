import { CTASection } from "@/components/home/sections/cta-section";
import { DashboardPreview } from "@/components/platform/dashboard-preview";
import { PlatformHero } from "@/components/platform/platform-hero";

export default function PlatformPage() {
  return (
    <>
      <PlatformHero />
      <DashboardPreview />
      {/* <BenefitsSection /> */}
      <CTASection />
    </>
  );
}
