import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { kitchenProducts, type KitchenProduct } from "@/lib/data/kitchen";

export const metadata = {
  title: "Island Kitchens | OPPOLIA Woodworths Kenya",
  description: "The ultimate culinary centerpiece featuring a standalone central island.",
};

export default function IslandKitchenPage() {
  // Pull only the island kitchens from the catalogue
  const products = kitchenProducts.filter((p: KitchenProduct) => p.category === "island");

  return (
    <div className="w-full bg-oppolia-background">
      {/* HERO SECTION */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1610177534644-34d881503b83?q=80&w=687&auto=format&fit=crop"
          alt="Island Kitchen Design"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <span className="text-oppolia-accent text-sm uppercase tracking-[0.2em] font-semibold mb-4 block">
            The Collection
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
            Island Kitchen
          </h1>
        </div>
      </section>

      {/* EDITORIAL DESCRIPTION */}
      <section className="py-24 container mx-auto px-6 md:px-12 max-w-4xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary mb-8">
          The Center of Gravity
        </h2>
        <p className="font-sans text-lg text-oppolia-text/80 leading-relaxed mb-8">
          The Island Kitchen transforms the cooking space from a purely functional zone into the social epicenter of the home. Featuring expansive monolithic stone surfaces, integrated smart appliances, and sophisticated under-counter storage, our islands are designed to command the room while offering uncompromised utility.
        </p>
      </section>

      {/* DYNAMIC PRODUCT GRID */}
      <section className="py-12 container mx-auto px-6 md:px-12 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {products.map((product: KitchenProduct) => (
            <div key={product.id} className="group flex flex-col">
              <div className="relative w-full aspect-[4/3] overflow-hidden mb-6 bg-gray-200">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-3xl text-oppolia-primary mb-3 uppercase tracking-wider">
                {product.name}
              </h3>
              <p className="font-sans text-oppolia-text/70 leading-relaxed text-sm md:text-base">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 bg-oppolia-primary text-center px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
          Command Your Kitchen
        </h2>
        <p className="font-sans text-white/70 mb-10 max-w-lg mx-auto">
          Speak with our team to explore island dimensions, material pairings, and spatial flow for your home.
        </p>
        <Link href="/contact/business-meeting-reservations">
          <Button className="bg-oppolia-accent text-oppolia-primary hover:bg-white">
            Book Consultation
          </Button>
        </Link>
      </section>
    </div>
  );
}