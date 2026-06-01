import React from "react";
import { lShapeKitchenProducts } from "@/lib/data/l-shape-kitchen-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "L-Shape Kitchen Collections | Oppolia Woodworths",
  description: "An open, adaptable layout perfect for integrating dining spaces and modern living with premium cabinetry.",
};

export default function LShapeKitchenListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          L-Shape Kitchens
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The perfect balance of openness and utility. Our L-shape collections are designed to 
          seamlessly integrate with your dining and living areas, offering a natural flow for the modern home.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {lShapeKitchenProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/kitchen/l-shaped-kitchen" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Adapt to your lifestyle.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Explore how an L-shape layout can transform your residence. Our specialists are ready 
            to help you customize your space for comfort and style.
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
