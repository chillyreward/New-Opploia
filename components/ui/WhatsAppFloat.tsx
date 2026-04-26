"use client";

import React from "react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/254724523064?text=Hello%2C%20this%20is%20Oppolia%20Woodworths%20Kenya.%20I'm%20interested%20in%20your%20products%20and%20would%20like%20more%20information." 

      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[150] w-14 h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Tooltip / Label / Quick Options */}
      <div className="absolute right-0 bottom-full mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none group-hover:pointer-events-auto">
        <div className="bg-white border border-oppolia-accent/20 rounded-xl shadow-2xl p-4 min-w-[200px]">
          <div className="flex items-center gap-2 mb-4 px-2 pb-2 border-b border-neutral-100">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-oppolia-primary">Designer Online</span>
          </div>
          <div className="flex flex-col gap-1">
            <a 
              href="https://wa.me/254724523064?text=I'd%20like%20to%20get%20pricing%20for%20Oppolia%20designs." 
              className="px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-50 hover:text-oppolia-accent transition-colors flex items-center justify-between group/link"
            >
              Get Pricing
              <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">→</span>
            </a>
            <a 
              href="https://wa.me/254724523064?text=I'm%20interested%20in%20customizing%20an%20Oppolia%20design." 
              className="px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-50 hover:text-oppolia-accent transition-colors flex items-center justify-between group/link"
            >
              Customize Design
              <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">→</span>
            </a>
            <a 
              href="https://wa.me/254724523064?text=I'd%20like%20to%20book%20a%20design%20consultation." 
              className="px-3 py-2 text-xs text-neutral-600 hover:bg-neutral-50 hover:text-oppolia-accent transition-colors flex items-center justify-between group/link"
            >
              Book Consultation
              <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">→</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* SVG Icon */}
      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.031 0C5.385 0 0 5.388 0 12.037c0 2.128.552 4.195 1.602 6.02L.032 24l6.104-1.602a11.967 11.967 0 005.895 1.542h.005c6.645 0 12.031-5.389 12.031-12.038C24 5.389 18.676 0 12.031 0zm0 21.936c-1.8 0-3.565-.483-5.112-1.4l-.367-.217-3.8.997 1.014-3.704-.239-.379a9.98 9.98 0 01-1.528-5.263c0-5.516 4.489-10.005 10.005-10.005 5.517 0 10.006 4.489 10.006 10.005 0 5.517-4.489 10.006-10.006 10.006zm5.495-7.514c-.301-.151-1.782-.881-2.059-.982-.276-.101-.478-.151-.678.151-.201.302-.779.982-.955 1.183-.176.202-.352.227-.653.076-1.492-.751-2.658-1.444-3.692-3.18-.101-.176-.011-.271.14-.421.135-.136.301-.352.452-.529.151-.176.201-.301.301-.502.101-.201.05-.377-.025-.528-.075-.151-.678-1.632-.93-2.235-.245-.588-.495-.508-.678-.518-.176-.008-.378-.008-.578-.008-.201 0-.528.075-.804.377-.276.301-1.055 1.03-1.055 2.512 0 1.482 1.08 2.914 1.231 3.115.151.201 2.126 3.245 5.145 4.545.719.31 1.28.495 1.718.634.721.229 1.378.197 1.895.119.578-.088 1.782-.728 2.032-1.431.251-.703.251-1.306.176-1.431-.075-.126-.276-.201-.578-.352z" />
      </svg>
    </a>
  );
}
