import React from "react";
import { aluminumDoorWindowProducts } from "@/lib/data/aluminum-door-window-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Aluminum Doors & Windows | Oppolia Woodworths",
  description: "High-performance aluminum systems for modern architecture. Discover our range of sliding doors, casement windows, and sunrooms.",
};

export default function AluminumDoorWindowListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Doors & Windows Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Aluminum Collection
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Architectural precision, structural strength. Our aluminum systems bridge the gap between 
          interior comfort and exterior views, engineered for thermal performance and timeless modern style.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {aluminumDoorWindowProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/doors-windows/aluminum-doors-and-windows" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Frame your vision.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our aluminum specialists are ready to help you engineer a custom solution for your project. 
            Consult with us to design a window or door system that maximizes light and architectural flow.
          </p>
          <a 
            href="/contact/business-meeting-reservations"
            className="inline-flex items-center justify-center px-12 py-5 border border-white text-white font-label-caps tracking-[0.2em] hover:bg-white hover:text-oppolia-primary transition-all duration-300 uppercase text-xs"
          >
            Book Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
