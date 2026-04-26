"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { productFamilies } from "@/lib/data/product";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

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

  const searchQuery = query.toLowerCase().trim();

  // Smart search logic
  let exactMatches: any[] = [];
  let relatedCategories: any[] = [];

  if (searchQuery) {
    productFamilies.forEach((family) => {
      // Check family match
      if (family.title.toLowerCase().includes(searchQuery) || family.description.toLowerCase().includes(searchQuery)) {
        exactMatches.push({ type: 'category', title: family.title, href: family.href });
      } else {
        relatedCategories.push({ type: 'category', title: family.title, href: family.href });
      }

      // Check subcategories match
      family.subcategories.forEach((sub) => {
        if (sub.title.toLowerCase().includes(searchQuery)) {
          exactMatches.push({ type: 'product', title: sub.title, href: sub.href, parent: family.title });
        }
      });
    });
  }

  // If no exact matches, pick some top-level categories to suggest
  const suggestions = relatedCategories.slice(0, 3);

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-3xl bg-white shadow-2xl p-8 mx-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center border-b border-oppolia-neutral pb-4 mb-6">
          <svg className="w-6 h-6 text-oppolia-primary mr-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            autoFocus
            type="text"
            placeholder="Search products, categories, or keywords..."
            className="w-full text-2xl font-light text-oppolia-primary focus:outline-none placeholder:text-neutral-300"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={onClose} className="p-2 text-neutral-400 hover:text-oppolia-primary transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="min-h-[300px] max-h-[60vh] overflow-y-auto pr-2">
          {!searchQuery ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-neutral-400 font-light">
              <p>Type to start searching our collections</p>
            </div>
          ) : exactMatches.length > 0 ? (
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-oppolia-accent font-medium mb-4">Search Results</h3>
              <ul className="space-y-2">
                {exactMatches.map((match, idx) => (
                  <li key={idx}>
                    <Link 
                      href={match.href}
                      onClick={onClose}
                      className="block p-4 border border-transparent hover:border-oppolia-neutral hover:bg-neutral-50 transition-all group"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-serif text-lg text-oppolia-primary group-hover:text-oppolia-accent transition-colors">
                            {match.title}
                          </p>
                          {match.parent && (
                            <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">{match.parent} Collection</p>
                          )}
                        </div>
                        <span className="text-neutral-300 group-hover:text-oppolia-accent transition-colors">→</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-neutral-50 p-6 border border-neutral-100 text-center">
                <p className="text-lg text-oppolia-primary font-serif mb-2">
                  No exact matches found for "{query}"
                </p>
                <p className="text-neutral-500 font-light">
                  However, we recommend exploring these related categories.
                </p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-oppolia-accent font-medium mb-4">Suggested Categories</h3>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {suggestions.map((sug, idx) => (
                    <li key={idx}>
                      <Link 
                        href={sug.href}
                        onClick={onClose}
                        className="block p-4 border border-oppolia-neutral hover:border-oppolia-accent hover:shadow-md transition-all group text-center"
                      >
                        <p className="font-serif text-oppolia-primary group-hover:text-oppolia-accent transition-colors">
                          {sug.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
