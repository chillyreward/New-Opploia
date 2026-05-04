import React from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = {
  title: "Premium Furniture Collection | Oppolia Woodworths Kenya",
  description: "Curated signature furniture pieces for refined luxury living. Explore our living room, bedroom, dining, and custom furniture collections.",
};

const furnitureSubcategories = [
  {
    id: "living-room-furniture",
    title: "Living Room Furniture",
    description: "Premium sofas, armchairs, coffee tables, and TV units curated for modern luxury living.",
    href: "/products/furniture/living-room-furniture",
    image: "/images/products/furniture/Modern-Style-Living-Room-3-1-2.jpg",
  },
  {
    id: "bedroom-furniture",
    title: "Bedroom Furniture",
    description: "Elegant beds, nightstands, and dressers designed for ultimate comfort and architectural style.",
    href: "/products/furniture/bedroom-furniture",
    image: "/images/products/furniture/Modern-Tatami-Bedroom-Design-1-1.jpg",
  },
  {
    id: "dining-furniture",
    title: "Dining Furniture",
    description: "Signature dining tables and chairs that transform every meal into a sophisticated experience.",
    href: "/products/furniture/dining-furniture",
    image: "/images/products/furniture/elegant-dinning-room-ot-0120032-3-1-1.jpg",
  },
  {
    id: "custom-furniture",
    title: "Custom Furniture",
    description: "Bespoke furniture pieces designed and manufactured to your exact specifications and space requirements.",
    href: "/products/furniture/custom-furniture",
    image: "/images/products/furniture/high-end-Side-Cabinet-with-UV-Lacquer-and-Glass-Materials-BLCG20016-033-3-1-1.jpg",
  },
];

export default function FurnitureCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Furniture Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Furniture
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Curated signature pieces that bring character, comfort, and uncompromising luxury to every corner of your home.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {furnitureSubcategories.map((category) => (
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
