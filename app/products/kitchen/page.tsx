import React from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { kitchenImages } from "@/lib/data/image-maps/kitchenImages";

export const metadata = {
  title: "Kitchen Cabinets Kenya | Luxury Modern Kitchen Designs",
  description: "Explore premium kitchen cabinets in Kenya. High-end architectural kitchen layouts including Modern, Island, U-Shaped, and L-Shaped. Get a free quote today.",
};

const kitchenSubcategories = [
  {
    id: "modern-kitchen",
    title: "Modern Kitchen",
    description: "Sleek, minimal, and contemporary designs with clean lines and premium finishes.",
    href: "/products/kitchen/modern-kitchen",
    image: kitchenImages.modern,
  },
  {
    id: "island-kitchen",
    title: "Island Kitchen",
    description: "The ultimate culinary centerpiece featuring a standalone central island for prep and gathering.",
    href: "/products/kitchen/island-kitchen",
    image: kitchenImages.island,
  },
  {
    id: "u-shaped-kitchen",
    title: "U-Shaped Kitchen",
    description: "Maximum efficiency and storage with three connected walls of premium cabinetry.",
    href: "/products/kitchen/u-shaped-kitchen",
    image: kitchenImages.uShape,
  },
  {
    id: "l-shaped-kitchen",
    title: "L-Shaped Kitchen",
    description: "An open, adaptable layout perfect for integrating dining spaces and modern living.",
    href: "/products/kitchen/l-shaped-kitchen",
    image: kitchenImages.lShape,
  },
  {
    id: "straight-kitchen",
    title: "Straight Kitchen",
    description: "A single, continuous wall of elegant cabinetry ideal for minimalist or compact spaces.",
    href: "/products/kitchen/straight-kitchen",
    image: kitchenImages.straight,
  },
  {
    id: "t-shaped-kitchen",
    title: "T-Shaped Kitchen",
    description: "A bold architectural statement combining a main wall with a striking perpendicular peninsula.",
    href: "/products/kitchen/t-shaped-kitchen",
    image: kitchenImages.tShape,
  },
];

export default function KitchenCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Kitchen
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The heart of the home, engineered with architectural precision and uncompromising luxury.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {kitchenSubcategories.map((category) => (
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
