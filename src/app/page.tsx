import { MainLayout } from "@/components/layout/MainLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { AudienceSection } from "@/components/home/AudienceSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ToolsSection } from "@/components/home/ToolsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <BenefitsSection />
      <AudienceSection />
      <FeaturesSection />
      <TestimonialsSection />
      <ToolsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTASection />
    </MainLayout>
  );
}
