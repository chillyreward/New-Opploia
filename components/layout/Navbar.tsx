"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNavigation, NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [isVisible, setIsVisible] = React.useState(true);
  const [isAtTop, setIsAtTop] = React.useState(true);
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [lastScrollY, setLastScrollY] = React.useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  // Scroll logic
  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine if at top
      setIsAtTop(currentScrollY < 10);

      // Determine show/hide
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide
        setIsVisible(false);
        setActiveMenu(null); // Close dropdowns on scroll
      } else {
        // Scrolling up - show
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close menus on route change
  React.useEffect(() => {
    setActiveMenu(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleMouseEnter = (item: NavItem) => {
    if (item.children) {
      setActiveMenu(item.title);
    } else {
      setActiveMenu(null);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out",
          isVisible ? "translate-y-0" : "-translate-y-full",
          isAtTop 
            ? "bg-transparent py-6" 
            : "bg-white/80 backdrop-blur-xl py-4 border-b border-black/5"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-xl font-serif tracking-[0.2em] font-light text-black transition-opacity hover:opacity-70"
          >
            OPPOLIA
          </Link>

          {/* Desktop Navigation */}
          <nav 
            className="hidden lg:flex items-center space-x-10"
            onMouseLeave={() => setActiveMenu(null)}
          >
            {mainNavigation.map((item) => (
              <div
                key={item.title}
                className="relative flex items-center h-full"
                onMouseEnter={() => handleMouseEnter(item)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "text-[10px] uppercase tracking-[0.25em] font-medium transition-colors duration-300",
                    pathname === item.href ? "text-oppolia-accent" : "text-black/60 hover:text-black"
                  )}
                >
                  {item.title}
                </Link>
                
                {/* Visual Indicator for Active Menu */}
                {activeMenu === item.title && (
                  <div className="absolute -bottom-1 left-0 right-0 h-[1px] bg-oppolia-accent animate-in fade-in slide-in-from-left-1 duration-300" />
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <Link 
              href="/contact/business-meeting-reservations"
              className="hidden md:block text-[10px] uppercase tracking-[0.25em] font-medium text-black/60 hover:text-black transition-colors"
            >
              Consultation
            </Link>
            <Button 
              className="hidden md:flex bg-black text-white hover:bg-oppolia-accent text-[10px] tracking-[0.2em] h-10 px-6"
            >
              REQUEST QUOTE
            </Button>
            
            {/* Mobile Toggle */}
            <button 
              className="lg:hidden p-2 text-black"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-[1px] bg-black mb-1.5 transition-all" />
              <div className="w-6 h-[1px] bg-black transition-all" />
            </button>
          </div>
        </div>

        {/* Dropdown / Mega-Menu Panel */}
        <div 
          className={cn(
            "absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-black/5 overflow-hidden transition-all duration-500 ease-in-out",
            activeMenu ? "max-h-[60vh] opacity-100 visible" : "max-h-0 opacity-0 invisible"
          )}
          onMouseEnter={() => activeMenu && setActiveMenu(activeMenu)}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="container mx-auto px-12 py-16">
            <div className="grid grid-cols-12 gap-12">
              {/* Left Side: Active Menu Title */}
              <div className="col-span-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-oppolia-accent mb-4 block">
                  Exploration
                </span>
                <h2 className="text-3xl font-serif font-light text-black lowercase italic">
                  {activeMenu}
                </h2>
              </div>

              {/* Right Side: Links Grid */}
              <div className="col-span-9 grid grid-cols-3 gap-y-6 gap-x-12">
                {mainNavigation.find(n => n.title === activeMenu)?.children?.map((child) => (
                  <Link
                    key={child.title}
                    href={child.href}
                    className="group flex items-center space-x-2"
                  >
                    <span className="text-[11px] uppercase tracking-[0.1em] text-black/40 group-hover:text-oppolia-accent transition-colors duration-300">
                      {child.title}
                    </span>
                    <div className="w-0 h-[1px] bg-oppolia-accent transition-all duration-300 group-hover:w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[90] bg-white transition-transform duration-700 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-32 px-10 pb-10">
          <nav className="flex flex-col space-y-8">
            {mainNavigation.map((item) => (
              <div key={item.title} className="flex flex-col space-y-4">
                <Link
                  href={item.href}
                  className="text-2xl font-serif font-light text-black hover:text-oppolia-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.title}
                </Link>
                {item.children && (
                  <div className="flex flex-col space-y-2 pl-4 border-l border-black/5">
                    {item.children.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        className="text-sm text-black/50 hover:text-black transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          
          <div className="mt-auto pt-10 border-t border-black/5 flex flex-col space-y-4">
            <Button className="w-full bg-black text-white h-12 uppercase tracking-widest text-[10px]">
              Request Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Backdrop for Dropdown */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/5 z-[95] transition-opacity duration-500 pointer-events-none lg:block hidden",
          activeMenu ? "opacity-100" : "opacity-0"
        )}
      />
    </>
  );
}
