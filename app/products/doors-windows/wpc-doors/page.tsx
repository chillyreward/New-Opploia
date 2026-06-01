import React from "react";
import { wpcDoorProducts } from "@/lib/data/wpc-door-data";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata = {
  title: "WPC Door Collections | Oppolia Woodworths",
  description: "Durable Wood Plastic Composite doors designed for high-performance interior separation and long-lasting elegance.",
};

export default function WPCDoorListingPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Doors & Windows Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          WPC Doors
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          High-performance material science. Our WPC door collections offer the beauty of natural wood 
          with the structural stability of composite technology, built for a lifetime of maintenance-free use.
        </p>
      </section>

      {/* Product Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {wpcDoorProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath="/products/doors-windows/wpc-doors" 
            />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Engineered for excellence.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Discover why WPC technology is the future of interior doors. Consult with our 
            specialists to choose a door system that provides superior durability and modern style.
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
