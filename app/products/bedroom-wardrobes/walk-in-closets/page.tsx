import React from "react";
import { walkInClosetProducts } from "@/lib/data/walk-in-closet-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Walk-In Closet Collections | Oppolia Woodworths",
  description: "Bespoke dressing rooms and expansive walk-in closet systems designed for ultimate organization and premium luxury.",
};

export default function WalkInClosetListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Wardrobe Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Walk-In Closets
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The sanctuary of the modern home. Our walk-in collections transform your dressing space 
          into a private boutique, blending architectural storage with a refined aesthetic experience.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {walkInClosetProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bedroom-wardrobes/walk-in-closets" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Design your sanctuary.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our closet specialists are ready to help you engineer a bespoke walk-in solution 
            that maximizes every cubic inch of your storage potential.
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
