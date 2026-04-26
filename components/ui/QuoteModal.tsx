"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export function QuoteModal({ isOpen, onClose, productName }: QuoteModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Auto close after 3 seconds on success
    setTimeout(() => {
      onClose();
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-oppolia-primary/80 backdrop-blur-md transition-opacity animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-xl bg-white shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        {/* Decorative accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-oppolia-accent" />
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-oppolia-primary transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {isSuccess ? (
          <div className="p-12 text-center py-24 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-serif text-3xl text-oppolia-primary mb-4">Request Received</h3>
            <p className="text-neutral-500 font-light max-w-sm mx-auto">
              Thank you for your interest. A design consultant from Oppolia Woodworths will contact you shortly to discuss your project.
            </p>
          </div>
        ) : (
          <div className="p-8 md:p-12">
            <div className="mb-10">
              <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-4 block">
                Exclusive Consultation
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary">Request a Quote</h2>
              {productName && (
                <p className="mt-3 text-sm text-neutral-500 italic">
                  Inquiry for: <span className="text-oppolia-primary font-medium">{productName}</span>
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Full Name</label>
                  <input
                    required
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Email Address</label>
                  <input
                    required
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Phone Number</label>
                  <input
                    required
                    type="tel"
                    id="phone"
                    placeholder="+254 724 523 064"
                    className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="project" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Project Type</label>
                  <select
                    id="project"
                    className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light appearance-none"
                  >
                    <option>Kitchen Renovation</option>
                    <option>Wardrobe & Bedroom</option>
                    <option>Bathroom Vanity</option>
                    <option>Whole House Customization</option>
                    <option>Commercial Development</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Project Details</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your space and vision..."
                  className="w-full bg-neutral-50 border border-neutral-100 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors text-sm font-light resize-none"
                ></textarea>
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-5 text-xs tracking-[0.3em] uppercase bg-oppolia-primary text-white hover:bg-oppolia-accent transition-all duration-500 shadow-xl mt-4 border-none"
              >
                {isSubmitting ? "Processing..." : "Get Free Quote"}
              </Button>
              
              <p className="text-[9px] text-center text-neutral-400 uppercase tracking-widest leading-relaxed">
                By submitting, you agree to our privacy policy. <br/>
                Our team typically responds within 24 business hours.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
