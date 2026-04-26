"use client";

import React from "react";
import { LeadForm } from "@/components/ui/LeadForm";

export default function DealershipPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Dealership Opportunities
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Join the global Oppolia network. We are looking for visionary partners to expand the reach of premium customization in Kenya and across East Africa.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 shadow-2xl border border-neutral-100">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-serif text-oppolia-primary mb-4">Partner with Oppolia Woodworths</h2>
            <p className="text-neutral-500 font-light text-sm">
              Inquire about dealership and franchise opportunities. Our expansion team will review your application and contact you for a discovery meeting.
            </p>
          </div>
          <LeadForm source="Dealership Opportunity Inquery" />
        </div>
      </section>

      {/* Support Info */}
      <section className="pb-24 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-xl font-serif text-oppolia-primary mb-6">Partnership Desk</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-neutral-500 font-light text-sm">
            <span>📞 +254 724 523 064</span>
            <span className="hidden md:block w-1 h-1 bg-neutral-300 rounded-full" />
            <span>✉️ bwire@oppoliakenya.co.ke</span>
          </div>
        </div>
      </section>
    </div>
  );
}
