import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Island Kitchens | OPPOLIA Woodworths Kenya",
  description: "The ultimate culinary centerpiece featuring a standalone central island.",
};

export default function IslandKitchenPage() {
  return (
    <div className="w-full bg-oppolia-background">
      {/* HERO SECTION */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=2070&auto=format&fit=crop"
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

      {/* FEATURE/GALLERY BLOCK (Text + Image Split) */}
      <section className="py-12 container mx-auto px-6 md:px-12 max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative aspect-[4/3] bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2070&auto=format&fit=crop" alt="Seamless Integration" fill className="object-cover" />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-oppolia-primary mb-4">Seamless Entertaining</h3>
            <p className="font-sans text-oppolia-text/70 leading-relaxed">
              Bridge the gap between host and guest. Our island extensions can be customized with elevated dining tiers, integrated wine cooling, and hidden prep sinks, ensuring the chef remains part of the conversation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="font-serif text-2xl text-oppolia-primary mb-4">Architectural Presence</h3>
            <p className="font-sans text-oppolia-text/70 leading-relaxed">
              Anchored like a sculpture in the center of the room. We utilize book-matched marble, brushed brass accents, and cantilevered seating spaces to turn the island into a profound architectural statement.
            </p>
          </div>
          <div className="order-1 lg:order-2 relative aspect-[4/3] bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=2068&auto=format&fit=crop" alt="Architectural Presence" fill className="object-cover" />
          </div>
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