import React from "react";
import { builtInWardrobeProducts } from "@/lib/data/built-in-bedroom-wardrobes-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Built-In Wardrobes | Oppolia Woodworths Kenya",
  description: "Seamlessly integrated bedroom wardrobes and closet systems designed for the modern Kenyan home.",
};

export default function BuiltInWardrobesPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Wardrobe Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Built-In Wardrobes
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Experience architectural excellence with our curated built-in wardrobe collection. 
          Bespoke designs tailored for the most discerning Kenyan homes.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {builtInWardrobeProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bedroom-wardrobes/built-in-wardrobes" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
