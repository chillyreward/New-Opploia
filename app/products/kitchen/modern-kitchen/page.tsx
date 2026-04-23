import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Modern Kitchens | OPPOLIA Woodworths Kenya",
  description: "Sleek, minimal, and contemporary kitchen designs.",
};

export default function ModernKitchenPage() {
  return (
    <div className="w-full bg-oppolia-background">
      {/* HERO SECTION */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Kitchen Design"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <span className="text-oppolia-accent text-sm uppercase tracking-[0.2em] font-semibold mb-4 block">
            The Collection
          </span>
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
            Modern Kitchen
          </h1>
        </div>
      </section>

      {/* EDITORIAL DESCRIPTION */}
      <section className="py-24 container mx-auto px-6 md:px-12 max-w-4xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary mb-8">
          The Art of Subtraction
        </h2>
        <p className="font-sans text-lg text-oppolia-text/80 leading-relaxed mb-8">
          Our Modern Kitchen collection is defined by strict architectural lines, handle-less cabinetry, and a monolithic approach to materials. By hiding the complex mechanics of the kitchen behind seamless matte panels and natural stone, we create a space of absolute calm and unparalleled functionality.
        </p>
      </section>

      {/* IMAGE LED GALLERY (Asymmetric Grid) */}
      <section className="py-12 container mx-auto px-6 md:px-12 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 relative aspect-[4/3] bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" alt="Modern Layout" fill className="object-cover" />
          </div>
          <div className="md:col-span-4 relative aspect-square md:aspect-auto bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop" alt="Detail View" fill className="object-cover" />
          </div>
          <div className="md:col-span-5 relative aspect-square bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop" alt="Material Finish" fill className="object-cover" />
          </div>
          <div className="md:col-span-7 relative aspect-[16/9] bg-gray-200 overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=2070&auto=format&fit=crop" alt="Lighting Detail" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 bg-oppolia-primary text-center px-4">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
          Design Your Modern Space
        </h2>
        <p className="font-sans text-white/70 mb-10 max-w-lg mx-auto">
          Consult with our architectural specialists to begin drafting your bespoke modern kitchen layout.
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