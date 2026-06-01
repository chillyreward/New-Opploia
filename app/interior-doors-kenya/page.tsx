import React from "react";
import Image from "next/image";
import { LeadForm } from "@/components/ui/LeadForm";
import { TrustSection } from "@/components/ui/TrustSection";
import { RevealSection } from "@/components/ui/RevealSection";
import { CategoryGrid } from "@/components/homepage/CategoryGrid";

export const metadata = {
  title: "Architectural Interior Doors Kenya | Modern Door Designs Nairobi",
  description: "Premium interior doors in Nairobi, Kenya. Modern designs, architectural precision, and durable finishes. High-end Italian style for your luxury home.",
};

export default function DoorsLandingPage() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative py-32 bg-oppolia-primary overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://www.oppoliahome.com/wp-content/uploads/2024/03/White-interior-door-with-red-stripes1-768x470.webp" 
            className="object-cover"
            alt="Luxury Doors Kenya"
            fill
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
            The Entrance to Luxury
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight">
            Interior Doors <br/>
            <span className="italic">in Nairobi, Kenya</span>
          </h1>
          <p className="text-white/70 font-light text-lg max-w-2xl mx-auto mb-12">
            Precision-engineered doors that define your space. Architectural transitions that combine Italian aesthetics with uncompromising durability.
          </p>
        </div>
      </section>

      {/* Main Conversion Section */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl text-oppolia-primary mb-12">Architectural Transitions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Modern Finishes</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">From minimalist lacquer to textured wood grains, our doors are the perfect finishing touch.</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-oppolia-primary">Silent Engineering</h3>
                <p className="text-sm text-black/60 leading-relaxed font-light">Precision hardware and soft-closing mechanisms for a superior tactile experience.</p>
              </div>
            </div>
            <div className="relative w-full aspect-video shadow-2xl mb-12">
              <Image 
                src="https://www.oppoliahome.com/wp-content/uploads/2021/03/1-OBD21-016-1-1-1.jpg" 
                className="object-cover"
                alt="Door Design"
                fill
              />
            </div>
          </div>

          <div className="lg:col-span-5 sticky top-32">
            <div className="bg-white p-8 md:p-12 shadow-2xl border border-black/5 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-oppolia-accent" />
              <h3 className="font-serif text-2xl text-oppolia-primary mb-2">Request Pricing</h3>
              <p className="text-xs text-neutral-400 mb-8 uppercase tracking-widest">Door Collection Catalog & Quote</p>
              <LeadForm source="Doors Landing" />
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
            <h2 className="font-serif text-3xl text-oppolia-primary">Explore Door Collections</h2>
          </div>
          <CategoryGrid />
        </div>
      </section>
    </main>
  );
}
