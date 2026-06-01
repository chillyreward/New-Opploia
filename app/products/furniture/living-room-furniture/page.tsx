import React from "react";
import { furnitureProducts } from "@/lib/data/furniture-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Living Room Furniture | Oppolia Woodworths Kenya",
  description: "Premium sofas, armchairs, coffee tables, and TV units curated for modern luxury living.",
};

export default function LivingRoomFurniturePage() {
  const products = furnitureProducts.filter(p => 
    p.name.toLowerCase().includes('sofa') || 
    p.name.toLowerCase().includes('tv') || 
    p.name.toLowerCase().includes('cabinet') ||
    p.name.toLowerCase().includes('living')
  );

  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Furniture Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Living Room Furniture
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Premium sofas, armchairs, coffee tables, and TV units curated for modern luxury living.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/furniture/living-room-furniture" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
