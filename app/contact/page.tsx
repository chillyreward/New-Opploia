"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/ui/LeadForm";

const faqPreview = [
  {
    q: "What products does Oppolia Woodworths offer?",
    a: "We offer premium whole-house customization including modern kitchen cabinets, custom bedroom-wardrobes, bathroom vanities, interior and exterior doors, windows, and curated freestanding furniture."
  },
  {
    q: "Can I customize the dimensions and finishes of my cabinetry?",
    a: "Absolutely. We specialize in bespoke solutions. Our design team will work with you to tailor dimensions, materials, colors, and hardware to perfectly fit your space and aesthetic."
  },
  {
    q: "What is the typical lead time from order to delivery?",
    a: "Since every order is custom manufactured in our global facilities, the typical lead time is 8 to 12 weeks, which includes manufacturing, rigorous quality control, and shipping to Kenya."
  }
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Contact Oppolia Woodworths Kenya
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Connect with our design experts to discuss your upcoming project. From custom kitchens to full whole-house developments, we deliver precision and luxury tailored to your vision.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">Get In Touch</span>
              <h2 className="text-3xl md:text-4xl font-serif text-oppolia-primary mb-8">Speak to our Specialists</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Phone</p>
                  <a href="tel:+254724523064" className="text-xl font-serif text-oppolia-primary hover:text-oppolia-accent transition-colors">
                    +254 724 523 064
                  </a>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Email</p>
                  <a href="mailto:bwire@oppoliakenya.co.ke" className="text-xl font-serif text-oppolia-primary hover:text-oppolia-accent transition-colors truncate block">
                    bwire@oppoliakenya.co.ke
                  </a>
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Location</p>
                  <p className="text-xl font-serif text-oppolia-primary">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 border border-oppolia-accent/20 bg-neutral-50 rounded-sm">
              <h3 className="text-xl font-serif text-oppolia-primary mb-4">Direct Chat</h3>
              <p className="text-neutral-500 font-light text-sm mb-6">
                Need a quick response? Message our design team directly on WhatsApp for pricing and design inquiries.
              </p>
              <a 
                href="https://wa.me/254724523064?text=Hello%2C%20I'd%20like%20to%20inquire%20about%20Oppolia%20Woodworths%20Kenya%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-bold tracking-widest uppercase text-[10px] hover:scale-105 transition-all shadow-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.388 0 12.037c0 2.128.552 4.195 1.602 6.02L.032 24l6.104-1.602a11.967 11.967 0 005.895 1.542h.005c6.645 0 12.031-5.389 12.031-12.038C24 5.389 18.676 0 12.031 0zm0 21.936c-1.8 0-3.565-.483-5.112-1.4l-.367-.217-3.8.997 1.014-3.704-.239-.379a9.98 9.98 0 01-1.528-5.263c0-5.516 4.489-10.005 10.005-10.005 5.517 0 10.006 4.489 10.006 10.005 0 5.517-4.489 10.006-10.006 10.006zm5.495-7.514c-.301-.151-1.782-.881-2.059-.982-.276-.101-.478-.151-.678.151-.201.302-.779.982-.955 1.183-.176.202-.352.227-.653.076-1.492-.751-2.658-1.444-3.692-3.18-.101-.176-.011-.271.14-.421.135-.136.301-.352.452-.529.151-.176.201-.301.301-.502.101-.201.05-.377-.025-.528-.075-.151-.678-1.632-.93-2.235-.245-.588-.495-.508-.678-.518-.176-.008-.378-.008-.578-.008-.201 0-.528.075-.804.377-.276.301-1.055 1.03-1.055 2.512 0 1.482 1.08 2.914 1.231 3.115.151.201 2.126 3.245 5.145 4.545.719.31 1.28.495 1.718.634.721.229 1.378.197 1.895.119.578-.088 1.782-.728 2.032-1.431.251-.703.251-1.306.176-1.431-.075-.126-.276-.201-.578-.352z" /></svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-12 shadow-2xl border border-neutral-100">
            <h3 className="text-2xl font-serif text-oppolia-primary mb-8">Send a Message</h3>
            <LeadForm source="Contact Page" />
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-oppolia-primary mb-4">Common Inquiries</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mx-auto" />
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqPreview.map((faq, idx) => (
              <div key={idx} className="bg-white p-6 md:p-8 border border-neutral-200">
                <h4 className="text-lg font-serif text-oppolia-primary mb-3">{faq.q}</h4>
                <p className="text-neutral-500 font-light leading-relaxed text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact/faq" className="text-[10px] uppercase tracking-widest text-oppolia-accent font-bold hover:text-oppolia-primary transition-colors">
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
