"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function RequestConsultationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      <div className="container mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          
          {/* Left Column: Context & Imagery */}
          <div className="flex flex-col h-full">
            <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Design Service</span>
            <h1 className="text-4xl md:text-5xl font-serif text-oppolia-primary mb-6 leading-tight">
              Request a Consultation
            </h1>
            <div className="w-16 h-[1px] bg-oppolia-accent mb-8" />
            <p className="text-oppolia-text/70 font-light leading-relaxed mb-10 text-lg max-w-md">
              Connect with our design experts to discuss your upcoming project. From custom kitchens to full whole-house developments, we deliver precision and luxury tailored to your vision.
            </p>
            
            <div className="relative aspect-[4/3] w-full max-w-md overflow-hidden bg-oppolia-neutral/30 mt-auto hidden md:block">
              <Image 
                src="https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-whole-house-design.webp" 
                alt="Luxury Interior Design" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="bg-white p-10 md:p-14 border border-oppolia-neutral shadow-sm relative">
            {submitted ? (
              <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-10 text-center animate-in fade-in z-10">
                <div className="w-16 h-16 rounded-full border-2 border-oppolia-accent flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-oppolia-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif text-oppolia-primary mb-4">Request Received</h3>
                <p className="text-oppolia-text/70 font-light">
                  Thank you for reaching out. One of our design consultants will contact you shortly to discuss your project.
                </p>
              </div>
            ) : null}

            <h2 className="text-2xl font-serif text-oppolia-primary mb-8">Project Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-oppolia-primary font-medium block">
                  Full Name
                </label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full border-b border-oppolia-neutral bg-transparent py-3 focus:outline-none focus:border-oppolia-accent transition-colors font-light text-oppolia-primary"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-oppolia-primary font-medium block">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full border-b border-oppolia-neutral bg-transparent py-3 focus:outline-none focus:border-oppolia-accent transition-colors font-light text-oppolia-primary"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-widest text-oppolia-primary font-medium block">
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full border-b border-oppolia-neutral bg-transparent py-3 focus:outline-none focus:border-oppolia-accent transition-colors font-light text-oppolia-primary"
                    placeholder="+254 724 523 064"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="projectType" className="text-xs uppercase tracking-widest text-oppolia-primary font-medium block">
                  Project Type
                </label>
                <select 
                  id="projectType" 
                  required
                  className="w-full border-b border-oppolia-neutral bg-transparent py-3 focus:outline-none focus:border-oppolia-accent transition-colors font-light text-oppolia-primary appearance-none cursor-pointer"
                >
                  <option value="" disabled selected>Select a project type</option>
                  <option value="residential_kitchen">Residential - Kitchen Only</option>
                  <option value="residential_whole_house">Residential - Whole House</option>
                  <option value="commercial_apartment">Commercial - Apartment Complex</option>
                  <option value="commercial_hotel">Commercial - Hotel/Hospitality</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2 pt-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-oppolia-primary font-medium block">
                  Project Message
                </label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  className="w-full border-b border-oppolia-neutral bg-transparent py-3 focus:outline-none focus:border-oppolia-accent transition-colors font-light text-oppolia-primary resize-none"
                  placeholder="Tell us about your timeline, design preferences, and dimensions..."
                ></textarea>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-oppolia-accent text-white h-14 uppercase tracking-widest text-xs hover:bg-oppolia-primary transition-colors disabled:opacity-70 border-none"
                >
                  {isSubmitting ? "Submitting..." : "Get Free Quote"}
                </Button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
