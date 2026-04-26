import React from "react";
import { furnitureProducts } from "@/lib/data/furniture-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Premium Furniture Collection | Oppolia Woodworths",
  description: "Bespoke sofas, dining tables, and cabinetry. Discover our curated collection of premium home furniture designed for modern luxury living.",
};

export default function FurnitureListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Home Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Furniture
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The essence of comfort. Our furniture collections are curated to elevate your daily living, 
          merging ergonomic design with premium materials for a sophisticated home environment.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {furnitureProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/furniture" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Curate your life.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our design consultants can help you select the perfect pieces to complete your interior vision. 
            Consult with us to find furniture that harmonizes with your home's unique character.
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
