import React from "react";
import Image from "next/image";
import { LeadForm } from "@/components/ui/LeadForm";
import { TrustSection } from "@/components/ui/TrustSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata = {
  title: "Modern Kitchen Cabinets Kenya | Luxury Italian Kitchen Designs",
  description: "Bespoke kitchen cabinets in Nairobi, Kenya. High-end Italian kitchen designs, architectural precision, and premium materials. Get a free quote today.",
};

export default function KitchenLandingPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-32 bg-oppolia-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://www.oppoliahome.com/wp-content/uploads/2023/10/Modern-Minimalist-L-shaped-Grey-Lacquer-Kitchen-Cabinet-Plum-1.jpg" 
            className="object-cover"
            alt="Luxury Kitchen Kenya"
            fill
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
            Kenya's Premier Kitchen Designer
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight">
            Premium Kitchen Cabinets <br/>
            <span className="italic">in Nairobi, Kenya</span>
          </h1>
          <p className="text-white/70 font-light text-lg max-w-2xl mx-auto mb-12">
            Transform your culinary space with bespoke Italian-inspired cabinetry, engineered for architectural perfection and luxury living.
          </p>
        </div>
      </section>

      {/* Main Conversion Section */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl text-oppolia-primary mb-12">Architectural Excellence in Every Detail</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Modern Minimalism</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">Sleek lines, handleless designs, and premium lacquer finishes for the modern Kenyan home.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Bespoke Fitting</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">Precision measurement and custom manufacturing to fit your specific kitchen layout perfectly.</p>
              </div>
            </div>
            <div className="relative w-full aspect-video shadow-2xl mb-12">
              <Image 
                src="https://www.oppoliahome.com/wp-content/uploads/2023/10/U-shaped-Light-Luxury-Green-and-Wood-Kitchen-Cabinet-Cilan-1.jpg" 
                className="object-cover"
                alt="Kitchen Design"
                fill
              />
            </div>
          </div>

          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-black/5 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-oppolia-accent" />
              <h3 className="font-serif text-2xl text-oppolia-primary mb-2">Get Your Free Quote</h3>
              <p className="text-xs text-neutral-400 mb-8 uppercase tracking-widest">Consultation & Design Estimate</p>
              <LeadForm source="Kitchen Landing" />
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
            <h2 className="font-serif text-3xl text-oppolia-primary">Explore Kitchen Collections</h2>
          </div>
          <CategoryGrid />
        </div>
      </section>
    </main>
  );
}
