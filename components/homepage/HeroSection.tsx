"use client";

import { homepageData } from "@/lib/data/homepage";
import Link from "next/link";
import { useQuote } from "@/components/providers/QuoteProvider";

export function HeroSection() {
  const { hero } = homepageData;
  const { openQuoteModal } = useQuote();

  return (
    <section className="relative w-full h-screen min-h-[760px] flex items-center justify-start overflow-hidden pt-24">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={hero.image}
          alt="Luxury Kitchen Hero Image"
          className="w-full h-full object-cover object-center"
        />
        {/* Left-weighted navy wash keeps the headline legible on a bright photo */}
        <div className="absolute inset-0 bg-gradient-to-r from-oppolia-primary/80 via-oppolia-primary/35 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-oppolia-primary/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-container-max mx-auto px-8 md:px-16 grid grid-cols-12 gap-gutter">
        <div className="col-span-12 md:col-span-8 lg:col-span-7 flex flex-col justify-center h-full">
          <h1 className="font-display-xl text-display-xl text-white mb-stack-lg drop-shadow-sm">
            {hero.title}
          </h1>
          <p className="font-body-lg text-body-lg text-white/90 max-w-xl mb-4">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button
              onClick={() => openQuoteModal()}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-oppolia-accent text-white font-label-caps text-[11px] font-bold border border-oppolia-accent hover:bg-white hover:text-oppolia-primary transition-all duration-500 uppercase tracking-[0.3em] shadow-xl"
            >
              Get Free Quote
            </button>
            <Link
              href="/contact/request-consultation"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-transparent text-white font-label-caps text-[11px] border border-white/40 hover:border-white transition-all duration-500 uppercase tracking-[0.3em] backdrop-blur-sm"
            >
              Talk to a Designer
            </Link>
          </div>
        </div>
      </div>

      {/* Proof strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden md:block">
        <ul className="mx-auto flex max-w-container-max items-center gap-10 px-8 md:px-16 pb-8 text-white/85">
          {[["100+", "Signature projects"], ["5 yr", "Warranty"], ["East Africa", "Service area"]].map(([n, l]) => (
            <li key={l} className="flex items-baseline gap-3 border-t border-white/25 pt-4">
              <span className="font-serif text-2xl text-white">{n}</span>
              <span className="text-[11px] uppercase tracking-[0.18em]">{l}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
