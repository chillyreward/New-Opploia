"use client";

import React, { useState, useEffect } from "react";
import { LeadForm } from "./LeadForm";

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if we've already shown it this session
    const shown = sessionStorage.getItem("exit_intent_shown");
    if (shown) setHasShown(true);

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShown) return;
      
      // If mouse leaves the top of the window (moving towards address bar)
      if (e.clientY < 0) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("exit_intent_shown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-oppolia-primary/80 backdrop-blur-md animate-in fade-in duration-500"
        onClick={() => setIsOpen(false)}
      />
      
      <div className="relative w-full max-w-lg bg-white shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="absolute top-0 left-0 w-full h-1 bg-oppolia-accent" />
        
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-oppolia-primary transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-4 block">
              Wait — One Last Thing
            </span>
            <h2 className="font-serif text-3xl text-oppolia-primary mb-3">
              Get a Free Design Consultation
            </h2>
            <p className="text-sm text-neutral-500 font-light italic">
              Before you go, let our experts help you visualize your dream space.
            </p>
          </div>

          <LeadForm />
        </div>
      </div>
    </div>
  );
}
