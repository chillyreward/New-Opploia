"use client";

import React, { useState } from "react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface LeadFormProps {
  productName?: string;
  source?: string;
  className?: string;
}

export function LeadForm({ productName, source, className }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className={cn("text-center py-12 animate-in fade-in duration-500", className)}>
        <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-oppolia-primary mb-3">Thank You!</h3>
        <p className="text-neutral-500 font-light text-sm max-w-xs mx-auto">
          Our team will contact you shortly to discuss your project.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      {productName && (
        <div className="bg-oppolia-accent/5 p-3 border-l-2 border-oppolia-accent mb-6">
          <p className="text-[10px] uppercase tracking-widest text-oppolia-accent font-bold mb-1">Inquiring About</p>
          <p className="text-sm text-oppolia-primary font-medium">{productName}</p>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Full Name</label>
        <input
          required
          type="text"
          id="name"
          placeholder="e.g. John Doe"
          className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Email Address</label>
          <input
            required
            type="email"
            id="email"
            placeholder="john@example.com"
            className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Phone Number</label>
          <input
            required
            type="tel"
            id="phone"
            placeholder="+254 724 523 064"
            className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="project" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Project Type</label>
        <select
          id="project"
          className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light appearance-none"
        >
          <option>Kitchen Cabinets</option>
          <option>Wardrobe & Closet</option>
          <option>Bathroom Vanity</option>
          <option>Whole House Customization</option>
          <option>Doors & Windows</option>
          <option>Commercial Project</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Message</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your requirements..."
          className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light resize-none"
        ></textarea>
      </div>

      <Button 
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 text-xs tracking-[0.3em] uppercase bg-oppolia-accent text-white hover:bg-oppolia-primary transition-all duration-500 shadow-lg mt-2 border-none"
      >
        {isSubmitting ? "Processing..." : "Get Free Quote"}
      </Button>
      
      <p className="text-[9px] text-center text-neutral-400 uppercase tracking-widest leading-relaxed">
        Expert consultation • 24h Response • Bespoke Design
      </p>
    </form>
  );
}
