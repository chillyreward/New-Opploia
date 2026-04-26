import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Bathroom Vanities Kenya | Luxury Spa Solutions",
  description: "Premium bathroom vanities in Kenya. Wall-mounted floating units and elegant freestanding floor designs for your luxury bathroom sanctuary.",
};

const bathroomSubcategories = [
  {
    id: "wall-mounted-floating",
    title: "Wall Mounted & Floating Vanities",
    description: "Architectural suspension — floating vanities that keep the floor visually open with refined, elevated storage.",
    href: "/products/bathroom/wall-mounted-floating-bathroom-vanities",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/modern-elegance-bathroom-cabinet1-768x470.webp",
  },
  {
    id: "free-standing",
    title: "Free Standing Vanities",
    description: "Grounding luxury in architectural strength — freestanding vanities with ample storage and timeless presence.",
    href: "/products/bathroom/free-standing-bathroom-vanities",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Red-Light-Luxury-Bathroom-Vanity-Floating-Cabinet1-768x470.webp",
  },
];

export default function BathroomCategoryPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Bathroom Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Bathroom
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Transform your bathroom into a private spa sanctuary with our precision-crafted vanity collections.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-4xl mx-auto">
          {bathroomSubcategories.map((category) => (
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
