import { HeroSection } from "@/components/homepage/HeroSection";
import { VisualBreakSection } from "@/components/homepage/VisualBreakSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";
import { AboutSection } from "@/components/homepage/AboutSection";
import { SignatureStrip } from "@/components/homepage/SignatureStrip";
import { RevealSection } from "@/components/ui/RevealSection";
import { TrustSection } from "@/components/ui/TrustSection";
import { Testimonials } from "@/components/ui/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      
      <RevealSection>
        <VisualBreakSection />
      </RevealSection>
      
      <RevealSection>
        <TrustSection />
      </RevealSection>

      <RevealSection>
        <Testimonials />
      </RevealSection>
      
      <RevealSection>
        <CategoryGrid />
      </RevealSection>
      
      <RevealSection>
        <AboutSection />
      </RevealSection>
      
      <RevealSection>
        <SignatureStrip />
      </RevealSection>
    </div>
  );
}
