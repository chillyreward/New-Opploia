"use client";

import * as React from "react";
import Link from "next/link";
import { mainNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 flex h-20 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tighter text-black">
              OPPOLIA
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {mainNavigation.map((item) => (
              <div key={item.title} className="relative group">
                <Link
                  href={item.href}
                  className="transition-colors hover:text-black/70 text-black/90"
                >
                  {item.title}
                </Link>
                {item.children && (
                  <div className="absolute left-0 top-full hidden group-hover:block pt-4 w-64">
                    <div className="bg-white border shadow-lg rounded-md overflow-hidden">
                      {item.children.map((child) => (
                        <Link
                          key={child.title}
                          href={child.href}
                          className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button className="hidden md:flex">Request Quote</Button>
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Placeholder */}
      {isOpen && (
        <div className="md:hidden border-t bg-white px-4 py-6 space-y-4">
          {mainNavigation.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="block text-lg font-medium"
              onClick={() => setIsOpen(false)}
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
