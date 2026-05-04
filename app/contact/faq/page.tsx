"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const faqData = [
  {
    category: "Products & Customization",
    questions: [
      {
        q: "What products does Oppolia Woodworths offer?",
        a: "We offer premium whole-house customization including modern kitchen cabinets, custom bedroom-wardrobes, bathroom vanities, interior and exterior doors, windows, and curated freestanding furniture."
      },
      {
        q: "Can I customize the dimensions and finishes of my cabinetry?",
        a: "Absolutely. We specialize in bespoke solutions. Our design team will work with you to tailor dimensions, materials, colors, and hardware to perfectly fit your space and aesthetic."
      },
      {
        q: "What materials do you use for your kitchen cabinets?",
        a: "We use high-quality, internationally certified materials including lacquer, melamine, UV, PVC thermofoil, and solid wood, all complying with E1 emission standards for safety and durability."
      }
    ]
  },
  {
    category: "Pricing & Ordering",
    questions: [
      {
        q: "How do I get a quote for my project?",
        a: "You can schedule a consultation with our design team. Provide us with your floor plans or room dimensions, and we will create a 3D design along with a detailed, transparent quotation."
      },
      {
        q: "Do you offer bulk pricing for commercial projects?",
        a: "Yes. We have dedicated B2B sales teams that work with developers, hoteliers, and contractors to provide competitive volume pricing for large-scale developments."
      }
    ]
  },
  {
    category: "Delivery & Installation",
    questions: [
      {
        q: "What is the typical lead time from order to delivery?",
        a: "Since every order is custom manufactured in our global facilities, the typical lead time is 8 to 12 weeks, which includes manufacturing, rigorous quality control, and shipping to Kenya."
      },
      {
        q: "Do you provide installation services in Kenya?",
        a: "Yes. Our local Oppolia Woodworths installation team consists of trained professionals who ensure your cabinetry and fixtures are installed flawlessly according to factory specifications."
      }
    ]
  },
  {
    category: "Warranty & After-Sales",
    questions: [
      {
        q: "What is the warranty period for Oppolia products?",
        a: "We provide comprehensive warranties on all our cabinetry and hardware. Typically, our cabinets come with a 5-year warranty, and hardware like Blum or Hettich carries its own manufacturer lifetime warranty."
      },
      {
        q: "How do I request maintenance or after-sales support?",
        a: "You can contact our local support team in Nairobi via phone at +254 724 523 064 or email bwire@oppoliakenya.co.ke. We respond to all maintenance requests within 24-48 business hours."
      }
    ]
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>("0-0");

  const toggleAccordion = (index: string) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Frequently Asked Questions
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Find answers to common questions about our products, customization process, pricing, delivery, and installation services.
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 container mx-auto px-6 md:px-12 max-w-4xl">
        {faqData.map((section, sectionIdx) => (
          <div key={section.category} className="mb-16">
            <h2 className="text-2xl font-serif text-oppolia-primary mb-8 border-b border-oppolia-neutral pb-4">
              {section.category}
            </h2>
            <div className="space-y-4">
              {section.questions.map((faq, faqIdx) => {
                const currentIndex = `${sectionIdx}-${faqIdx}`;
                const isOpen = openIndex === currentIndex;

                return (
                  <div 
                    key={faqIdx} 
                    className={`border transition-colors duration-300 ${isOpen ? 'border-oppolia-accent bg-white shadow-sm' : 'border-oppolia-neutral bg-transparent hover:bg-white'}`}
                  >
                    <button
                      className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                      onClick={() => toggleAccordion(currentIndex)}
                    >
                      <span className="font-serif text-lg text-oppolia-primary pr-8">{faq.q}</span>
                      <span className="text-oppolia-accent text-2xl font-light">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-6 pb-6 text-oppolia-text/80 font-light leading-relaxed">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="mt-20 text-center bg-white p-12 border border-oppolia-neutral shadow-sm">
          <h3 className="text-2xl font-serif text-oppolia-primary mb-4">Still have questions?</h3>
          <p className="text-oppolia-text/70 mb-8 font-light">
            Our design consultants are ready to assist you with any specific inquiries regarding your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact/request-consultation">
              <Button className="bg-oppolia-primary text-white px-10 h-14 uppercase tracking-widest text-xs hover:bg-oppolia-accent border-none">
                Get Free Quote
              </Button>
            </Link>
            <a 
              href="https://wa.me/254724523064"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#25D366] text-white px-10 h-14 uppercase tracking-widest text-xs font-bold hover:scale-105 transition-transform shadow-md"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
