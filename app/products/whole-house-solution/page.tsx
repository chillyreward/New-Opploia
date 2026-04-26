import React from "react";
import { wholeHouseSolutionProducts } from "@/lib/data/whole-house-solution-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Whole House Solutions | Oppolia Woodworths",
  description: "Bespoke whole-house interior design and furniture customization. Coordinated luxury for your entire home, from living rooms to bedrooms.",
};

export default function WholeHouseSolutionListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Full Home Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Whole House Solutions
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The art of coordinated living. Our whole-house solutions provide a unified architectural 
          language across every room, blending custom joinery with premium fitted furniture for a complete luxury home.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {wholeHouseSolutionProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/whole-house-solution" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Complete your sanctuary.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Design a home that speaks one language. Consult with our whole-house 
            specialists to coordinate your furniture, cabinetry, and interior styling into a unified masterpiece.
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
