import React from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = {
  title: "Whole House Solutions | Oppolia Woodworths Kenya",
  description: "Bespoke whole-house interior design and furniture customization. Coordinated luxury for your entire home, from living rooms to bedrooms.",
};

const homeSolutionsSubcategories = [
  {
    id: "whole-home-solutions",
    title: "Whole Home Solutions",
    description: "Cohesive, integrated design language across every room, blending custom joinery with premium fitted furniture.",
    href: "/products/home-solutions/whole-home-solutions",
    image: "/images/products/home-solutions/modern-whole-house-custom-cabinetry-design-1.jpg",
  },
  {
    id: "living-room-solutions",
    title: "Living Room Solutions",
    description: "Architectural wall units, TV cabinets, and coordinated furniture systems designed for sophisticated living.",
    href: "/products/home-solutions/living-room-solutions",
    image: "/images/products/home-solutions/living-coordinated-01.png",
  },
  {
    id: "full-interior-solutions",
    title: "Full Interior Solutions",
    description: "Comprehensive interior design and manufacturing services for a complete, turnkey luxury residence.",
    href: "/products/home-solutions/full-interior-solutions",
    image: "/images/products/home-solutions/bedroom-integration-01.png",
  },
];

export default function HomeSolutionsCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Full Home Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Home Solutions
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The art of coordinated living. Our whole-house solutions provide a unified architectural 
          language across every room.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {homeSolutionsSubcategories.map((category) => (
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
