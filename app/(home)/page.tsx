import { FeaturesSection } from "@/components/home/sections/features-section";
import { HeroSection } from "@/components/home/sections/hero-section";
import { TestimonialsSection } from "@/components/home/sections/testimonials-section";

const HomePage = () => {
  return (
    <div className="bg-linear-to-b min-h-screen from-white to-gray-50">
      <HeroSection />
      {/* <StatsSection /> */}
      <FeaturesSection />
      {/* <HowItWorksSection /> */}
      <TestimonialsSection />
      {/* <CTASection /> */}
    </div>
  );
};

export default HomePage;
