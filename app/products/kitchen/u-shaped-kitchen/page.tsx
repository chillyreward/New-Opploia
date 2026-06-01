import React from "react";
import { uShapeKitchenProducts } from "@/lib/data/u-shape-kitchen-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "U-Shape Kitchen Collections | Oppolia Woodworths",
  description: "Maximum efficiency and storage with three connected walls of premium cabinetry, designed for the modern home.",
};

export default function UShapeKitchenListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          U-Shape Kitchens
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The ultimate layout for culinary efficiency. Our U-shape collections maximize every inch 
          of space, providing expansive work surfaces and integrated storage for a seamless cooking experience.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {uShapeKitchenProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/kitchen/u-shaped-kitchen" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Optimize your space.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our specialists can help you engineer the perfect U-shape layout, ensuring ergonomic flow 
            and architectural precision for your kitchen.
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
