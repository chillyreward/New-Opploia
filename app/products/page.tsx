import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { productFamilies, type ProductFamily, type Subcategory } from "@/lib/data/product";

export const metadata = {
  title: "Our Collections | OPPOLIA Woodworths Kenya",
  description: "Explore our premium ecosystem of architectural home solutions.",
};

export default function ProductsPage() {
  return (
    <div className="w-full bg-oppolia-background">
      {/* SECTION 1: HERO */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
          alt="Oppolia Architectural Collections"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 tracking-wide drop-shadow-md">
            Our Collections
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light tracking-wide">
            A curated ecosystem of premium materials, precise engineering, and uncompromising architectural design.
          </p>
        </div>
      </section>

      {/* SECTION 2 & 3: MAIN PRODUCT FAMILY GRID & SUBCATEGORIES */}
      <section className="py-24 md:py-32 container mx-auto px-6 md:px-12 max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-24">
          {productFamilies.map((family: ProductFamily) => (
            <div key={family.id} className="flex flex-col group">
              {/* Premium Image Card */}
              <Link href={family.href} className="relative w-full aspect-[4/3] overflow-hidden mb-8 block bg-gray-100">
                <Image
                  src={family.image}
                  alt={family.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>

              {/* Family Title & Desc */}
              <Link href={family.href} className="block mb-4">
                <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary mb-3 hover:text-oppolia-accent transition-colors">
                  {family.title}
                </h2>
              </Link>
              <p className="font-sans text-oppolia-text/80 text-lg leading-relaxed mb-8 max-w-lg">
                {family.description}
              </p>

              {/* Subcategory Links (Section 3 Integration) */}
              {family.subcategories.length > 0 && (
                <div className="mt-auto pt-6 border-t border-black/10">
                  <span className="block text-xs uppercase tracking-[0.2em] text-oppolia-accent mb-4 font-semibold">
                    Explore Categories
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                    {family.subcategories.map((sub: Subcategory) => (
                      <li key={sub.title}>
                        <Link
                          href={sub.href}
                          className="font-sans text-sm text-oppolia-primary/70 hover:text-oppolia-accent transition-colors flex items-center gap-2"
                        >
                          <span className="w-1 h-1 bg-oppolia-accent rounded-full opacity-0 transition-opacity group-hover:opacity-100"></span>
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: FEATURED EDITORIAL */}
      <section className="relative w-full py-32 bg-oppolia-primary text-oppolia-background overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 flex flex-col justify-center max-w-xl">
            <span className="text-oppolia-accent text-sm uppercase tracking-[0.2em] font-semibold mb-6">
              Featured Collection
            </span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
              The Modern Island Kitchen
            </h2>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-10">
              Redefine the heart of your home. Our island kitchens are engineered to be the focal point of modern living, blending high-end monolithic surfaces with invisible, intelligent storage solutions.
            </p>
            <Link href="/products/kitchen/island-kitchen" className="block w-max">
              <Button variant="outline" className="border-oppolia-accent text-oppolia-accent hover:bg-oppolia-accent hover:text-oppolia-primary">
                View Island Kitchens
              </Button>
            </Link>
          </div>
          <div className="order-1 lg:order-2 relative aspect-square lg:aspect-[4/5] w-full">
            <Image
              src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=2070&auto=format&fit=crop"
              alt="Featured Island Kitchen"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-24 text-center container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary mb-6">
          Begin Your Project
        </h2>
        <p className="font-sans text-oppolia-text/70 mb-10 max-w-lg mx-auto">
          Speak directly with our architectural specialists to discuss your bespoke requirements and material selections.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact/business-meeting-reservations">
            <Button className="w-full sm:w-auto px-8">Book Consultation</Button>
          </Link>
          <a href="https://wa.me/254724523064" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="w-full sm:w-auto px-8 border-oppolia-primary text-oppolia-primary hover:bg-oppolia-primary hover:text-white">
              WhatsApp +254 724 523 064
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}