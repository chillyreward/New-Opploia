import React from "react";
import { bathroomFreestandingVanityProducts } from "@/lib/data/bathroom-freestanding-vanity-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Free Standing Bathroom Vanities | Oppolia Woodworths",
  description: "Bespoke floor-standing vanities combining classic stability with modern architectural design. Explore our premium bathroom storage.",
};

export default function FreestandingVanityListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Bathroom Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Freestanding Vanities
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Grounding luxury in architectural strength. Our freestanding collections offer a 
          definitive presence, merging ample storage capacity with timeless craftsmanship.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {bathroomFreestandingVanityProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bathroom/free-standing-bathroom-vanities" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Command your space.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our specialists can help you select a floor-standing vanity that complements your 
            bathroom's architecture while providing maximum storage efficiency.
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
