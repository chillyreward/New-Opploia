import React from "react";
import { furnitureProducts } from "@/lib/data/furniture-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Custom Furniture | Oppolia Woodworths Kenya",
  description: "Bespoke furniture pieces designed and manufactured to your exact specifications and space requirements.",
};

export default function CustomFurniturePage() {
  const products = furnitureProducts.filter(p => 
    p.name.toLowerCase().includes('custom') || 
    p.name.toLowerCase().includes('cabinet') ||
    p.name.toLowerCase().includes('tatami')
  );

  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Furniture Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Custom Furniture
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Bespoke furniture pieces designed and manufactured to your exact specifications and space requirements.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/furniture/custom-furniture" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
