import React from "react";
import { furnitureProducts } from "@/lib/data/furniture-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Dining Furniture | Oppolia Woodworths Kenya",
  description: "Signature dining tables and chairs that transform every meal into a sophisticated experience.",
};

export default function DiningFurniturePage() {
  const products = furnitureProducts.filter(p => 
    p.name.toLowerCase().includes('dining') || 
    p.name.toLowerCase().includes('table')
  );

  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Furniture Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Dining Furniture
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Signature dining tables and chairs that transform every meal into a sophisticated experience.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/furniture/dining-furniture" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
