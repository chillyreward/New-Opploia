"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { productFamilies, ProductFamily } from "@/lib/data/product";
import { allProducts, SearchProduct } from "@/lib/data/all-products";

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

  // Search results
  let matchingProducts: SearchProduct[] = [];
  let suggestedCategories: ProductFamily[] = [];

  if (searchQuery) {
    // 1. Find matching products
    matchingProducts = allProducts.filter(product => 
      product.name.toLowerCase().includes(searchQuery) || 
      product.category.toLowerCase().includes(searchQuery)
    ).slice(0, 8); // Limit results for better UI

    // 2. Find matching categories if no products found or for suggestions
    const matchingCategoryFamilies = productFamilies.filter(family => 
      family.title.toLowerCase().includes(searchQuery) || 
      family.description.toLowerCase().includes(searchQuery)
    );

    if (matchingProducts.length === 0) {
      // If no products found, suggest categories
      if (matchingCategoryFamilies.length > 0) {
        suggestedCategories = matchingCategoryFamilies.slice(0, 3);
      } else {
        // Fallback to general categories if nothing matches at all
        suggestedCategories = productFamilies.slice(0, 3);
      }
    }
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-white shadow-2xl p-8 mx-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center border-b border-oppolia-neutral pb-4 mb-6">
          <svg className="w-6 h-6 text-oppolia-primary mr-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            autoFocus
            type="text"
            placeholder="Search products, collections, or materials..."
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

        <div className="min-h-[300px] max-h-[65vh] overflow-y-auto pr-2 custom-scrollbar">
          {!searchQuery ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-neutral-400 font-light">
              <p className="text-sm tracking-widest uppercase mb-2">Discovery</p>
              <p className="text-lg">What are you looking for today?</p>
            </div>
          ) : matchingProducts.length > 0 ? (
            <div className="space-y-8">
              <div>
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-oppolia-accent font-bold mb-6">Product Results ({matchingProducts.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingProducts.map((product) => (
                    <Link 
                      key={product.id}
                      href={product.href}
                      onClick={onClose}
                      className="flex items-center gap-4 p-3 border border-neutral-100 hover:border-oppolia-accent hover:shadow-sm transition-all group"
                    >
                      <div className="relative w-20 h-20 bg-neutral-50 overflow-hidden shrink-0">
                        <Image 
                          src={product.image} 
                          alt={product.name}
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                          fill
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif text-base text-oppolia-primary truncate group-hover:text-oppolia-accent transition-colors">
                          {product.name}
                        </p>
                        <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">{product.category}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-neutral-50 p-8 border border-neutral-100 text-center">
                <p className="text-xl text-oppolia-primary font-serif mb-2">
                  No exact match found for &quot;{query}&quot;
                </p>
                <p className="text-neutral-500 font-light max-w-md mx-auto">
                  We couldn&apos;t find exactly what you were looking for, but you might find it in these collections.
                </p>
              </div>

              <div>
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-oppolia-accent font-bold mb-6 text-center">Explore Similar Categories</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {suggestedCategories.map((family) => (
                    <Link 
                      key={family.id}
                      href={family.href}
                      onClick={onClose}
                      className="relative h-40 overflow-hidden group"
                    >
                      <Image 
                        src={family.image} 
                        alt={family.title}
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        fill
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <p className="font-serif text-xl text-white tracking-wide">
                          {family.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
