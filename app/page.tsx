import { HeroSection } from "@/components/homepage/HeroSection";
import { VisualBreakSection } from "@/components/homepage/VisualBreakSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";
import { AboutSection } from "@/components/homepage/AboutSection";
import { SignatureStrip } from "@/components/homepage/SignatureStrip";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <VisualBreakSection />
      <CategoryGrid />
      <AboutSection />
      <SignatureStrip />
    </div>
  );
}
