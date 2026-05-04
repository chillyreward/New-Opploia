import React from "react";
import { builtInWardrobeProducts } from "@/lib/data/built-in-bedroom-wardrobes-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Built-In Wardrobe Collections | Oppolia Woodworths",
  description: "Seamlessly integrated storage solutions designed to maximize bedroom space with architectural elegance and premium finishes.",
};

export default function BuiltInWardrobeListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Wardrobe Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Built-In Wardrobes
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The art of architectural integration. Our built-in collections transform your bedroom walls 
          into high-performance storage zones that harmonize with your interior flow and aesthetic.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {builtInWardrobeProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bedroom-wardrobes/built-in-bedroom-wardrobes" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Integrate with elegance.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Discover how a built-in bedroom-wardrobes can enhance your bedroom's architecture. Consult with our 
            specialists to design a storage solution that fits your space with surgical precision.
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
