"use client";

import { homepageData } from "@/lib/data/homepage";
import Link from "next/link";
import { useQuote } from "@/components/providers/QuoteProvider";

export function HeroSection() {
  const { hero } = homepageData;
  const { openQuoteModal } = useQuote();

  return (
    <section className="relative w-full h-screen min-h-[800px] flex items-center justify-start overflow-hidden pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={hero.image}
          alt="Luxury Kitchen Hero Image"
          className="w-full h-full object-cover object-center"
        />
        {/* Minimal 15% dark overlay */}
        <div className="absolute inset-0 bg-oppolia-primary/15"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-container-max mx-auto px-8 md:px-16 grid grid-cols-12 gap-gutter">
        <div className="col-span-12 md:col-span-8 lg:col-span-7 flex flex-col justify-center h-full">
          <h1 className="font-display-xl text-display-xl text-white mb-stack-lg drop-shadow-sm">
            {hero.title}
          </h1>
          <p className="font-body-lg text-body-lg text-white/90 max-w-xl mb-12">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-6 mt-12">
            <button
              onClick={() => openQuoteModal()}
              className="inline-flex items-center justify-center px-10 py-5 bg-oppolia-accent text-white font-label-caps text-[11px] font-bold border border-oppolia-accent hover:bg-white hover:text-oppolia-primary transition-all duration-500 uppercase tracking-[0.3em] shadow-xl"
            >
              Get Free Quote
            </button>
            <Link
              href="/contact/request-consultation"
              className="inline-flex items-center justify-center px-10 py-5 bg-transparent text-white font-label-caps text-[11px] border border-white/40 hover:border-white transition-all duration-500 uppercase tracking-[0.3em] backdrop-blur-sm"
            >
              Talk to a Designer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
