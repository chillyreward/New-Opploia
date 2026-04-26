import React from "react";
import { bathroomFloatingVanityProducts } from "@/lib/data/bathroom-floating-vanity-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "Wall Mounted & Floating Bathroom Vanities | Oppolia Woodworths",
  description: "Modern architectural vanities that maximize space and style. Discover our premium wall-mounted bathroom storage solutions.",
};

export default function FloatingVanityListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Bathroom Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Floating Vanities
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Architectural suspension, modern luxury. Our wall-mounted collections create a sense of 
          limitless space, blending high-end storage with a clean, elevated bathroom aesthetic.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {bathroomFloatingVanityProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/bathroom/wall-mounted-floating-bathroom-vanities" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Elevate your retreat.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Discover how a floating vanity can transform your bathroom into a spa-like sanctuary. 
            Consult with our specialists to design a solution that balances modern geometry with daily utility.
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
