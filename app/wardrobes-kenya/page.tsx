import React from "react";
import Image from "next/image";
import { LeadForm } from "@/components/ui/LeadForm";
import { TrustSection } from "@/components/ui/TrustSection";
import { RevealSection } from "@/components/ui/RevealSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";

export const metadata = {
  title: "Premium Wardrobes Nairobi | Custom Walk-in Closets Kenya",
  description: "Bespoke bedroom-wardrobes systems in Nairobi, Kenya. Custom built-in closets, walk-in bedroom-wardrobes, and sliding door solutions. Architectural luxury for your bedroom.",
};

export default function WardrobeLandingPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-32 bg-oppolia-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://www.oppoliahome.com/wp-content/uploads/2025/06/puffy-warm-color-bedroom-with-built-in-closet-1.webp" 
            className="object-cover"
            alt="Luxury Wardrobe Kenya"
            fill
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
            The Art of Organization
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight">
            Custom Wardrobes <br/>
            <span className="italic">in Nairobi, Kenya</span>
          </h1>
          <p className="text-white/70 font-light text-lg max-w-2xl mx-auto mb-12">
            Elevate your bedroom with architectural bedroom-wardrobes systems. Precision engineering meets bespoke storage for the ultimate luxury closet experience.
          </p>
        </div>
      </section>

      {/* Main Conversion Section */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl text-oppolia-primary mb-12">Tailored to Your Lifestyle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Walk-in Closets</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">Spacious, open-format storage with integrated lighting and premium accessory islands.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Built-in Systems</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">Seamless architectural integration that maximizes space without compromising on style.</p>
              </div>
            </div>
            <div className="relative w-full aspect-video shadow-2xl mb-12">
              <Image 
                src="https://www.oppoliahome.com/wp-content/uploads/2025/06/modern-minimalist-master-bedroom-with-white-walk-in-closet-1.webp" 
                className="object-cover"
                alt="Wardrobe Design"
                fill
              />
            </div>
          </div>

          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-black/5 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-oppolia-accent" />
              <h3 className="font-serif text-2xl text-oppolia-primary mb-2">Start Your Design</h3>
              <p className="text-xs text-neutral-400 mb-8 uppercase tracking-widest">Free Wardrobe Consultation</p>
              <LeadForm source="Wardrobe Landing" />
            </div>
          </div>
        </div>
      </section>

      <RevealSection>
        <TrustSection />
      </RevealSection>

      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl text-oppolia-primary">Explore Wardrobe Collections</h2>
          </div>
          <CategoryGrid />
        </div>
      </section>
    </main>
  );
}
