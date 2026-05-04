import React from "react";
import { homeSolutionsData } from "@/lib/data/home-solutions-data"; // Need to check if this exists or use a generic one
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Subcategory | Oppolia Woodworths",
  description: "Premium architectural solutions for your luxury home.",
};

export default function SubcategoryPage() {
  // Logic to filter products by subcategory slug
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Collection
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Discover our curated selection of bespoke interior solutions.
        </p>
      </section>
      
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
           {/* Products will go here */}
        </div>
      </section>
    </main>
  );
}
