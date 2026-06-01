import React from "react";
import { islandKitchenProducts } from "@/lib/data/island-kitchen-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Island Kitchen Collections | Oppolia Woodworths",
  description: "The ultimate culinary centerpiece featuring a standalone central island for prep and gathering.",
};

export default function IslandKitchenListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Island Kitchens
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The social epicenter of the modern home. Our island collections transform the cooking space 
          into a versatile zone for culinary precision, architectural statement, and shared moments.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {islandKitchenProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={{...product, id: product.id.toString()}} 
              basePath="/products/kitchen/island-kitchen" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Design your centerpiece.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Consult with our architectural specialists to tailor an island solution that integrates 
            perfectly with your spatial flow and lifestyle.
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
