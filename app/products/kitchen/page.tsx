import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Kitchen Cabinets Kenya | Luxury Modern Kitchen Designs",
  description: "Explore premium kitchen cabinets in Kenya. High-end architectural kitchen layouts including Modern, Island, U-Shape, and L-Shape. Get a free quote today.",
};

const kitchenSubcategories = [
  {
    id: "modern",
    title: "Modern Kitchen",
    description: "Sleek, minimal, and contemporary designs with clean lines and premium finishes.",
    href: "/products/kitchen/modern-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp",
  },
  {
    id: "island",
    title: "Island Kitchen",
    description: "The ultimate culinary centerpiece featuring a standalone central island for prep and gathering.",
    href: "/products/kitchen/island-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/06/moqi-minimalist-kitchen-cabinet-1.webp",
  },
  {
    id: "u-shape",
    title: "U-Shape Kitchen",
    description: "Maximum efficiency and storage with three connected walls of premium cabinetry.",
    href: "/products/kitchen/u-shape-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/12/u-shaped-kitchen-with-peninsula-seating-obk22-m02-5-410x252.jpg",
  },
  {
    id: "l-shape",
    title: "L-Shape Kitchen",
    description: "An open, adaptable layout perfect for integrating dining spaces and modern living.",
    href: "/products/kitchen/l-shape-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2023/03/l-shaped-kitchen-in-off-white-and-gold-blcc23074-1-410x252.jpg",
  },
  {
    id: "straight",
    title: "Straight Kitchen",
    description: "A single, continuous wall of elegant cabinetry ideal for minimalist or compact spaces.",
    href: "/products/kitchen/straight-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/04/Contemporary-Parallel-White-Kitchen-Cabinets-Design-obk22-cha-1-1-410x252.jpg",
  },
  {
    id: "t-shape",
    title: "T-Shape Kitchen",
    description: "A bold architectural statement combining a main wall with a striking perpendicular peninsula.",
    href: "/products/kitchen/t-shape-kitchen",
    image: "https://www.oppoliahome.com/wp-content/uploads/2023/03/thermofoil-cabinets-kitchen-in-t-shaped-layout-blcc23072-1-410x252.jpg",
  },
];

export default function KitchenCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Kitchen
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          The heart of the home, engineered with architectural precision and uncompromising luxury.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {kitchenSubcategories.map((category) => (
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
