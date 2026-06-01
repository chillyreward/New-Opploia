import React from "react";
import { wholeHouseSolutionProducts } from "@/lib/data/home-solutions-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Full Interior Solutions | Oppolia Woodworths Kenya",
  description: "Premium full interior solutions in Nairobi, Kenya. Architectural excellence and bespoke luxury for your home.",
};

export default function FullInteriorSolutionsPage() {
  const products = wholeHouseSolutionProducts.filter(p => 
    p.name.toLowerCase().includes('interior') || 
    p.name.toLowerCase().includes('design') ||
    p.name.toLowerCase().includes('villa')
  );

  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Home Solutions Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Full Interior Solutions
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Experience architectural excellence with our curated full interior solutions collection. 
          Bespoke designs tailored for the most discerning Kenyan homes.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/home-solutions/full-interior-solutions" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
