import React from "react";
import Image from "next/image";
import Link from "next/link";
import { kitchenSubcategories } from "@/lib/data/kitchen";

export const metadata = {
  title: "Kitchen Collections | OPPOLIA Woodworths Kenya",
  description: "Explore our premium architectural kitchen layouts including Modern, Island, U-Shape, and more.",
};

export default function KitchenCategoryPage() {
  return (
    <div className="w-full bg-oppolia-background">
      {/* HERO SECTION */}
      <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-oppolia-primary">
        {/* Placeholder: Replace with your actual hero image in public/images/kitchen/ */}
        <Image
          src="/images/kitchen/kitchen-hero.jpg"
          alt="Oppolia Premium Kitchens"
          fill
          className="object-cover opacity-60"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-4 tracking-wide">
            Kitchen Collections
          </h1>
          <p className="font-sans text-lg text-white/80 max-w-xl mx-auto font-light">
            The heart of the home, engineered with architectural precision and uncompromising luxury.
          </p>
        </div>
      </section>

      {/* SUBCATEGORY GRID */}
      <section className="py-24 container mx-auto px-6 md:px-12 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {kitchenSubcategories.map((category) => (
            <Link key={category.id} href={category.href} className="group flex flex-col">
              <div className="relative w-full aspect-[4/5] overflow-hidden mb-6 bg-gray-200">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h2 className="font-serif text-2xl text-oppolia-primary mb-2 group-hover:text-oppolia-accent transition-colors">
                {category.title}
              </h2>
              <p className="font-sans text-oppolia-text/70 leading-relaxed text-sm">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}