"use client";

import React from "react";
import { useQuote } from "@/components/providers/QuoteProvider";

export function StickyCTA() {
  const { openQuoteModal } = useQuote();

  return (
    <div className="fixed bottom-24 right-6 z-[140] flex flex-col gap-3 group">
      <button
        onClick={() => openQuoteModal()}
        className="bg-oppolia-accent text-white px-6 py-3 shadow-2xl flex items-center gap-3 hover:bg-oppolia-primary transition-all duration-500 scale-90 md:scale-100 origin-right"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Get Free Quote</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  );
}
