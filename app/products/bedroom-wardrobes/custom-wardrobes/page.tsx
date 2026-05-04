import React from "react";
import { customWardrobeProducts } from "@/lib/data/custom-bedroom-wardrobes-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Custom Wardrobe Collections | Oppolia Woodworths",
  description: "Bespoke storage solutions tailored to your lifestyle. Discover our custom-built closets and master bedroom bedroom-wardrobes systems.",
};

export default function CustomWardrobeListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Wardrobe Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Custom Wardrobes
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Architectural storage engineered for the individual. Our custom bedroom-wardrobes collections 
          seamlessly integrate with your bedroom's layout, providing precision-organized zones for the modern bedroom-wardrobes.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {customWardrobeProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bedroom-wardrobes/custom-bedroom-wardrobes" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Tailored to your space.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our bedroom-wardrobes specialists can help you design a bespoke closet system that maximizes 
            your spatial efficiency and reflects your personal aesthetic.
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
