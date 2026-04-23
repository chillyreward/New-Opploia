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
  const [expandedMobileMenu, setExpandedMobileMenu] = React.useState<string | null>(null);
  
  const pathname = usePathname();
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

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
    setExpandedMobileMenu(null);
  }, [pathname]);

  // Desktop Hover Handlers
  const handleMouseEnter = (title: string, hasChildren: boolean) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (hasChildren) {
      setActiveMenu(title);
    } else {
      setActiveMenu(null);
    }
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200); // 200ms delay for stability
  };

  // Mobile Click Handlers
  const toggleMobileSubmenu = (title: string) => {
    setExpandedMobileMenu(expandedMobileMenu === title ? null : title);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out",
          isVisible ? "translate-y-0" : "-translate-y-full",
          isAtTop 
            ? "bg-transparent py-6" 
            : "bg-white/80 backdrop-blur-xl py-4 border-b border-black/5 shadow-sm"
        )}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-xl font-serif tracking-[0.2em] font-light text-black transition-opacity hover:opacity-70 z-[101]"
          >
            OPPOLIA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10 h-full">
            {mainNavigation.map((item) => (
              <div
                key={item.title}
                className="relative flex items-center h-full py-2"
                onMouseEnter={() => handleMouseEnter(item.title, !!item.children)}
                onMouseLeave={handleMouseLeave}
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
                {(activeMenu === item.title || pathname.startsWith(item.href) && item.href !== "/") && (
                  <div className="absolute -bottom-1 left-0 right-0 h-[1px] bg-oppolia-accent animate-in fade-in slide-in-from-left-1 duration-300" />
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-6 z-[101]">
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
              className="lg:hidden p-2 text-black focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={cn("w-6 h-[1px] bg-black mb-1.5 transition-all duration-300", isMobileMenuOpen && "rotate-45 translate-y-2")} />
              <div className={cn("w-6 h-[1px] bg-black mb-1.5 transition-all duration-300", isMobileMenuOpen && "opacity-0")} />
              <div className={cn("w-6 h-[1px] bg-black transition-all duration-300", isMobileMenuOpen && "-rotate-45 -translate-y-2")} />
            </button>
          </div>
        </div>

        {/* Dropdown / Mega-Menu Panel (Desktop) */}
        <div 
          className={cn(
            "absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-black/5 overflow-hidden transition-all duration-500 ease-in-out shadow-xl",
            activeMenu ? "max-h-[70vh] opacity-100 visible" : "max-h-0 opacity-0 invisible"
          )}
          onMouseEnter={() => {
            if (closeTimeoutRef.current) {
              clearTimeout(closeTimeoutRef.current);
              closeTimeoutRef.current = null;
            }
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mx-auto px-12 py-16">
            <div className="grid grid-cols-12 gap-12">
              {/* Left Side: Active Menu Title */}
              <div className="col-span-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-oppolia-accent mb-4 block font-semibold">
                  Exploration
                </span>
                <h2 className="text-4xl font-serif font-light text-black lowercase italic">
                  {activeMenu}
                </h2>
              </div>

              {/* Right Side: Links Grid */}
              <div className="col-span-9 grid grid-cols-3 gap-y-8 gap-x-12">
                {mainNavigation.find(n => n.title === activeMenu)?.children?.map((child) => (
                  <Link
                    key={child.title}
                    href={child.href}
                    className="group flex flex-col space-y-1"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] uppercase tracking-[0.15em] text-black/60 group-hover:text-oppolia-accent transition-colors duration-300 font-medium">
                        {child.title}
                      </span>
                      <div className="w-0 h-[1px] bg-oppolia-accent transition-all duration-300 group-hover:w-6" />
                    </div>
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
        <div className="flex flex-col h-full pt-32 px-8 pb-10 overflow-y-auto">
          <nav className="flex flex-col space-y-6">
            {mainNavigation.map((item) => (
              <div key={item.title} className="flex flex-col border-b border-black/5 pb-6">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="text-3xl font-serif font-light text-black hover:text-oppolia-accent transition-colors"
                    onClick={() => !item.children && setIsMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <button 
                      onClick={() => toggleMobileSubmenu(item.title)}
                      className="p-2"
                    >
                      <svg 
                        className={cn("w-6 h-6 transition-transform duration-300", expandedMobileMenu === item.title && "rotate-180")}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
                
                {/* Mobile Submenu Accordion */}
                <div 
                  className={cn(
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    expandedMobileMenu === item.title ? "max-h-[500px] mt-6 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="flex flex-col space-y-4 pl-4 border-l-2 border-oppolia-accent/20">
                    {item.children?.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        className="text-sm uppercase tracking-widest text-black/60 hover:text-black transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>
          
          <div className="mt-12 pt-10 border-t border-black/5 flex flex-col space-y-4">
            <Link href="/contact/business-meeting-reservations" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-black text-white h-14 uppercase tracking-widest text-[11px] font-semibold">
                Book Consultation
              </Button>
            </Link>
            <p className="text-center text-[10px] text-black/40 uppercase tracking-[0.2em] pt-4">
              Oppolia Woodworths Kenya
            </p>
          </div>
        </div>
      </div>

      {/* Backdrop for Dropdown (Desktop) */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/10 z-[95] transition-opacity duration-500 pointer-events-none lg:block hidden",
          activeMenu ? "opacity-100 backdrop-blur-sm" : "opacity-0"
        )}
      />
    </>
  );
}
