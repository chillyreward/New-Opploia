
import React from "react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = {
  title: "Full Interior Solutions | Oppolia Woodworths Kenya",
  description: "Premium full interior solutions in Nairobi, Kenya. Architectural excellence and bespoke luxury for your home.",
};

export default function FullInteriorSolutionsPage() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Home Solutions Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tight">
          Full Interior Solutions
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          Experience architectural excellence with our curated full interior solutions collection. 
          Bespoke designs tailored for the most discerning Kenyan homes.
        </p>
      </section>

      <section className="pb-32 container mx-auto px-6 md:px-12 text-center">
        <div className="py-20 border-y border-oppolia-primary/10">
          <h2 className="font-serif text-3xl text-oppolia-primary mb-6 italic">Collection Coming Soon</h2>
          <p className="font-sans text-black/60 mb-12 max-w-xl mx-auto">
            We are currently updating our digital catalog with the latest full interior solutions collections. 
            Visit our showroom or contact our designers for a private consultation.
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center justify-center px-12 py-4 bg-oppolia-primary text-white font-label-caps tracking-[0.2em] hover:bg-oppolia-accent transition-all duration-300 uppercase text-xs"
          >
            Request Catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
