"use client";

import React from "react";

const trustPoints = [
  {
    title: "Architectural Precision",
    description: "Every joint, finish, and dimension is engineered for a perfect fit using Italian design principles.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    title: "Bespoke Customization",
    description: "We don't believe in standard sizes. Your home is unique, and so is our cabinetry.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    )
  },
  {
    title: "Premium Materials",
    description: "Eco-friendly, durable, and luxury materials that stand the test of time in the Kenyan climate.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    title: "European Standards",
    description: "Manufactured to rigorous European quality and environmental certifications.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
];

const stats = [
  { label: "Signature Projects", value: "100+" },
  { label: "Design Options", value: "500+" },
  { label: "Warranty", value: "5 YR" },
  { label: "Service Area", value: "East Africa" }
];

export function TrustSection() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
              The Woodworths Advantage
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-oppolia-primary mb-8 leading-tight">
              Why Discerning <br/>
              Clients Choose Us
            </h2>
            <p className="text-black/60 font-light leading-relaxed max-w-md mb-12">
              Oppolia Woodworths Kenya isn&apos;t just about furniture; it&apos;s about architectural integration and lifestyle elevation.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-neutral-100">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <p className="text-3xl font-serif text-oppolia-primary mb-1">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {trustPoints.map((point, idx) => (
              <div 
                key={idx} 
                className={`p-10 border border-neutral-100 hover:border-oppolia-accent/20 transition-all duration-500 group ${idx === 1 ? 'md:translate-y-8' : ''}`}
              >
                <div className="w-12 h-12 bg-neutral-50 text-oppolia-accent flex items-center justify-center mb-8 group-hover:bg-oppolia-accent group-hover:text-white transition-colors duration-500">
                  {point.icon}
                </div>
                <h3 className="font-serif text-xl text-oppolia-primary mb-4">{point.title}</h3>
                <p className="text-sm text-black/50 font-light leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
