import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Interior Doors Kenya | Modern Architectural Door Designs",
  description: "Premium interior doors in Kenya. Modern designs, architectural precision, and durable finishes. High-end Italian style for luxury Kenyan homes.",
};

const doorsSubcategories = [
  {
    id: "interior-doors",
    title: "Interior Doors",
    description: "Bespoke interior doors in wood, glass, flush, and panel designs for refined room separation.",
    href: "/products/doors-windows/interior-doors",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/05/modern-white-flush-to-wall-interior-door-ydg156d-1.jpg",
  },
  {
    id: "wpc-doors",
    title: "WPC Doors",
    description: "High-performance Wood Plastic Composite doors — the beauty of natural wood with superior structural stability.",
    href: "/products/doors-windows/wpc-doors",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/09/brown-YDM003D-1.webp",
  },
  {
    id: "aluminum-doors-and-windows",
    title: "Aluminum Doors & Windows",
    description: "Precision-engineered aluminium sliding doors, casement windows, and folding systems for modern architecture.",
    href: "/products/doors-windows/aluminum-doors-and-windows",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/09/aluminium-double-glazed-sliding-doors-esd175m-1.jpg",
  },
];

export default function DoorsWindowsCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Doors & Windows Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Doors & Windows
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Precision-crafted openings that define transitions, frame views, and elevate every space they enter.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {doorsSubcategories.map((category) => (
            <Link key={category.id} href={category.href} className="group flex flex-col">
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
