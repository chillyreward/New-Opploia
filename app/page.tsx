import { HeroSection } from "@/components/homepage/HeroSection";
import { VisualBreakSection } from "@/components/homepage/VisualBreakSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";
import { AboutSection } from "@/components/homepage/AboutSection";
import { SignatureStrip } from "@/components/homepage/SignatureStrip";
import { RevealSection } from "@/components/ui/RevealSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      
      <RevealSection>
        <VisualBreakSection />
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
