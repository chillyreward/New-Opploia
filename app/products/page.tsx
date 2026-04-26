import React from "react";
import Link from "next/link";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";

export const metadata = {
  title: "Premium Custom Home Solutions & Collections | Oppolia Woodworths Kenya",
  description: "Experience architectural excellence with Oppolia Woodworths. Explore our custom kitchens, wardrobes, bathrooms, and whole-home interiors.",
};

const mainCategories = [
  {
    id: "kitchen",
    title: "Kitchen",
    description: "Architectural kitchen systems from island layouts to minimalist straight kitchens, engineered for culinary excellence.",
    href: "/products/kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp",
  },
  {
    id: "wardrobe",
    title: "Bedroom & Wardrobes",
    description: "Bespoke wardrobe systems — custom built-ins, walk-in closets, and sliding or hinged door collections.",
    href: "/products/wardrobe",
    image: "https://www.oppoliahome.com/wp-content/uploads/2023/06/dark-grey-custom-built-in-closet-with-island-obw23-m04-768x470.webp",
  },
  {
    id: "bathroom",
    title: "Bathroom",
    description: "Premium vanity collections from sleek floating wall-mounted units to elegant freestanding floor designs.",
    href: "/products/bathroom",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/modern-elegance-bathroom-cabinet1-768x470.webp",
  },
  {
    id: "doors-windows",
    title: "Doors & Windows",
    description: "Interior doors, WPC systems, and aluminium doors and windows designed for architectural precision and durability.",
    href: "/products/doors-windows",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/09/aluminium-double-glazed-sliding-doors-esd175m-1.jpg",
  },
  {
    id: "whole-house-solution",
    title: "Whole House Solution",
    description: "Coordinated whole-home interior design systems that unify cabinetry, furniture, and styling across every room.",
    href: "/products/whole-house-solution",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/04/Modern-Elegance-Italian-Style-Contemporary-Interior-Design15-1.webp",
  },
  {
    id: "furniture",
    title: "Furniture",
    description: "Premium sofas, dining tables, TV units, and bespoke storage pieces curated for modern luxury living.",
    href: "/products/furniture",
    image: "https://www.oppoliahome.com/wp-content/uploads/2021/02/cow-leather-sofa-os-0120019-3-1-1.jpg",
  },
];

export default function ProductsPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Complete Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Our Products
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          From bespoke kitchens to whole-house solutions, explore our curated catalog of 
          premium architectural furniture and interior systems.
        </p>
      </section>

      {/* Main Category Grid */}
      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {mainCategories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100 mb-6 shadow-md">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              <h2 className="font-serif text-2xl text-oppolia-primary mb-3 group-hover:text-oppolia-accent transition-colors">
                {category.title}
              </h2>
              <p className="font-sans text-black/60 leading-relaxed text-sm">
                {category.description}
              </p>
              <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-oppolia-accent font-semibold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                Explore Collection
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Not sure where to start?
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our design consultants will guide you through the entire collection to find solutions 
            that perfectly match your vision, space, and lifestyle.
          </p>
          <RequestQuoteButton
            className="inline-flex items-center justify-center px-12 py-5 border border-white text-white font-label-caps tracking-[0.2em] hover:bg-white hover:text-oppolia-primary transition-all duration-300 uppercase text-xs bg-transparent"
          >
            Book a Consultation
          </RequestQuoteButton>
        </div>
      </section>
    </main>
  );
}
