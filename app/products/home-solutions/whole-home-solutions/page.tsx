import React from "react";
import { wholeHouseSolutionProducts } from "@/lib/data/home-solutions-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Whole Home Solutions | Oppolia Woodworths Kenya",
  description: "Cohesive, integrated design language across every room, blending custom joinery with premium fitted furniture.",
};

export default function WholeHomeSolutionsPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Full Home Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Whole Home Solutions
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The art of coordinated living. Our whole-house solutions provide a unified architectural 
          language across every room.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {wholeHouseSolutionProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/home-solutions/whole-home-solutions" 
            />
          ))}
        </div>
      </section>
    </main>
  );
}
