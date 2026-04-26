"use client";

import React from "react";
import { LeadForm } from "@/components/ui/LeadForm";

interface ProductLeadSectionProps {
  productName: string;
}

export function ProductLeadSection({ productName }: ProductLeadSectionProps) {
  return (
    <section className="py-24 bg-neutral-50 border-y border-black/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
              Direct Inquiry
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-oppolia-primary mb-8 leading-tight">
              Interested in <br/>
              <span className="italic">{productName}?</span>
            </h2>
            <div className="space-y-6 text-black/60 font-light">
              <p className="flex items-start gap-4">
                <span className="text-oppolia-accent mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Bespoke customization for your specific dimensions.
              </p>
              <p className="flex items-start gap-4">
                <span className="text-oppolia-accent mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Premium materials and high-end finishes.
              </p>
              <p className="flex items-start gap-4">
                <span className="text-oppolia-accent mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                Expert installation and 24-month after-sales support.
              </p>
            </div>
            
            <div className="mt-12 p-6 border border-oppolia-accent/20 bg-white shadow-sm inline-block">
              <p className="text-[10px] uppercase tracking-widest text-oppolia-primary font-bold mb-2">Speak to us directly</p>
              <a href="tel:+254724523064" className="text-xl font-serif text-oppolia-accent hover:text-oppolia-primary transition-colors">
                +254 724 523 064
              </a>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 shadow-2xl border border-black/5 relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-oppolia-accent" />
            <h3 className="font-serif text-2xl text-oppolia-primary mb-8">Request This Design</h3>
            <LeadForm productName={productName} source="Product Page" />
          </div>
        </div>
      </div>
    </section>
  );
}
