import React from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { wardrobeImages } from "@/lib/data/image-maps/wardrobeImages";

export const metadata = {
  title: "Wardrobes Nairobi | Custom Walk-in Closets Kenya",
  description: "Bespoke bedroom-wardrobes in Nairobi, Kenya. Custom built-in closets, luxury walk-in bedroom-wardrobes, and sliding door solutions. Architectural excellence for your home.",
};

const wardrobeSubcategories = [
  {
    id: "custom-bedroom-wardrobes",
    title: "Custom Wardrobes",
    description: "Fully bespoke bedroom-wardrobes solutions designed around your unique space, lifestyle, and aesthetic vision.",
    href: "/products/bedroom-wardrobes/custom-bedroom-wardrobes",
    image: wardrobeImages.builtIn,
  },
  {
    id: "built-in-bedroom-wardrobes",
    title: "Built-In Wardrobes",
    description: "Seamlessly integrated bedroom-wardrobes systems that maximize storage and create a clean, architectural bedroom aesthetic.",
    href: "/products/bedroom-wardrobes/built-in-bedroom-wardrobes",
    image: wardrobeImages.builtIn,
  },
  {
    id: "walk-in-closet",
    title: "Walk-In Closet",
    description: "Luxury dressing rooms and walk-in closets that transform your bedroom-wardrobes into a curated personal sanctuary.",
    href: "/products/bedroom-wardrobes/walk-in-closet",
    image: wardrobeImages.builtIn,
  },
  {
    id: "hinged-door-bedroom-wardrobes",
    title: "Hinged Door Wardrobes",
    description: "Classic hinged-door bedroom-wardrobes collections with premium finishes and timeless architectural detailing.",
    href: "/products/bedroom-wardrobes/hinged-door-bedroom-wardrobes",
    image: wardrobeImages.fallback,
  },
  {
    id: "sliding-door-bedroom-wardrobes",
    title: "Sliding Door Wardrobes",
    description: "Space-efficient sliding door bedroom-wardrobes combining mirror panels, clean lines, and practical everyday access.",
    href: "/products/bedroom-wardrobes/sliding-door-bedroom-wardrobes",
    image: wardrobeImages.fallback,
  },
];

export default function WardrobeCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Wardrobe Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Bedroom & Wardrobes
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Bespoke storage systems that transform your bedroom into a curated personal sanctuary.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {wardrobeSubcategories.map((category) => (
            <Link key={category.id} href={category.href} className="group flex flex-col">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100 mb-6 shadow-md">
                <SafeImage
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
              <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-oppolia-accent font-semibold">
                Explore Collection
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
