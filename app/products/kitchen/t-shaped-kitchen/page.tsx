import React from "react";
import { tShapeKitchenProducts } from "@/lib/data/t-shape-kitchen-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "T-Shape Kitchen Collections | Oppolia Woodworths",
  description: "A bold architectural statement combining a main wall with a striking perpendicular peninsula for a dynamic kitchen experience.",
};

export default function TShapeKitchenListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          T-Shape Kitchens
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The ultimate layout for social cooking and defined zones. Our T-shape collections merge 
          architectural boldness with practical workflow, creating a distinctive culinary centerpiece.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {tShapeKitchenProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/kitchen/t-shaped-kitchen" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Make a statement.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Discover how a T-shape layout can redefine your kitchen. Consult with our specialists 
            to design a space that balances bold geometry with effortless utility.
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
