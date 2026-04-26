"use client";

import React from "react";
import { LeadForm } from "@/components/ui/LeadForm";

export default function BusinessMeetingPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            B2B & Business Reservations
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Dedicated consultation services for developers, architects, and commercial partners. Schedule a meeting with our corporate team to discuss large-scale projects.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-16 shadow-2xl border border-neutral-100">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-serif text-oppolia-primary mb-4">Request a Business Consultation</h2>
            <p className="text-neutral-500 font-light text-sm">
              Please provide your project details below and our commercial department will reach out within 24 hours.
            </p>
          </div>
          <LeadForm source="Business Meeting Reservation" />
        </div>
      </section>

      {/* Direct Contact */}
      <section className="pb-24 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-xl font-serif text-oppolia-primary mb-6">Commercial Inquiries</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-neutral-500 font-light">
            <a href="tel:+254724523064" className="hover:text-oppolia-accent transition-colors">+254 724 523 064</a>
            <span className="hidden md:block w-1 h-1 bg-neutral-300 rounded-full" />
            <a href="mailto:bwire@oppoliakenya.co.ke" className="hover:text-oppolia-accent transition-colors">bwire@oppoliakenya.co.ke</a>
          </div>
        </div>
      </section>
    </div>
  );
}
