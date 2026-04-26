"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { mainNavigation, NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { useQuote } from "@/components/providers/QuoteProvider";
import { SearchModal } from "@/components/ui/SearchModal";

export function Navbar() {
  const { openQuoteModal } = useQuote();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const [isAtTop, setIsAtTop] = React.useState(true);
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [lastScrollY, setLastScrollY] = React.useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = React.useState<string | null>(null);
  
  const pathname = usePathname();
  const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 10);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setActiveMenu(null);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  React.useEffect(() => {
    setActiveMenu(null);
    setIsMobileMenuOpen(false);
    setExpandedMobileMenu(null);
  }, [pathname]);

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
    }, 200);
  };

  const toggleMobileSubmenu = (title: string) => {
    setExpandedMobileMenu(expandedMobileMenu === title ? null : title);
  };

  const activeNavNode = mainNavigation.find(n => n.title === activeMenu);
  const hasImageCards = activeNavNode?.children?.some(child => child.image);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out border-b border-white/5",
          isVisible ? "translate-y-0" : "-translate-y-full",
          isAtTop 
            ? "bg-oppolia-primary/95 py-4 md:py-6" 
            : "bg-oppolia-primary py-3 md:py-4 shadow-sm"
        )}
      >
        <div className="w-full px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="z-[101] transition-opacity hover:opacity-80">
              <Logo />
            </Link>
          </div>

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
                    pathname === item.href || activeMenu === item.title ? "text-oppolia-accent" : "text-white/80 hover:text-white"
                  )}
                >
                  {item.title}
                </Link>
                
                {(activeMenu === item.title || (pathname.startsWith(item.href) && item.href !== "/")) && (
                  <div className="absolute -bottom-1 left-0 right-0 h-[1px] bg-oppolia-accent animate-in fade-in slide-in-from-left-1 duration-300" />
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-6 z-[101]">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-white hover:text-oppolia-accent transition-colors p-2 hidden md:block"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <Button 
              onClick={() => openQuoteModal()}
              className="hidden md:flex bg-oppolia-accent text-white hover:bg-white hover:text-oppolia-primary transition-colors text-[10px] tracking-[0.2em] h-10 px-6 rounded-none cursor-pointer"
            >
              REQUEST QUOTE
            </Button>
            
            <button 
              className="lg:hidden p-2 text-white focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={cn("w-6 h-[1px] bg-white mb-1.5 transition-all duration-300", isMobileMenuOpen && "rotate-45 translate-y-2")} />
              <div className={cn("w-6 h-[1px] bg-white mb-1.5 transition-all duration-300", isMobileMenuOpen && "opacity-0")} />
              <div className={cn("w-6 h-[1px] bg-white transition-all duration-300", isMobileMenuOpen && "-rotate-45 -translate-y-2")} />
            </button>
          </div>
        </div>

        {/* Dropdown / Mega-Menu Panel */}
        <div 
          className={cn(
            "absolute top-full left-0 right-0 bg-white border-b border-neutral-200 overflow-hidden transition-all duration-500 ease-in-out shadow-xl",
            activeMenu ? "max-h-[85vh] opacity-100 visible" : "max-h-0 opacity-0 invisible"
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
            <div className="flex justify-between items-end mb-12 border-b border-neutral-100 pb-6">
               <h2 className="text-4xl font-serif text-oppolia-primary uppercase tracking-wider">
                 {activeMenu}
               </h2>
               <Link href={activeNavNode?.href || "#"} className="text-xs uppercase tracking-widest text-oppolia-accent hover:text-oppolia-primary transition-colors">
                  View All {activeMenu} →
               </Link>
            </div>

            {hasImageCards ? (
              /* Image Grid Layout (Products / Showcase) */
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {activeNavNode?.children?.map((child) => (
                  <Link key={child.title} href={child.href} className="group block">
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 mb-4 rounded-sm">
                      {child.image ? (
                        <Image src={child.image} alt={child.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full bg-neutral-200" />
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                    </div>
                    <h3 className="text-lg font-serif text-oppolia-primary group-hover:text-oppolia-accent transition-colors">{child.title}</h3>
                    {child.description && (
                      <p className="text-sm text-neutral-500 font-light mt-1 line-clamp-2 leading-relaxed">
                        {child.description}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              /* Standard Text Layout (Company / Contact) */
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {activeNavNode?.children?.map((child) => (
                  <Link key={child.title} href={child.href} className="group block py-2 border-b border-transparent hover:border-oppolia-accent transition-colors">
                    <h3 className="text-lg font-serif text-oppolia-primary group-hover:text-oppolia-accent transition-colors">{child.title}</h3>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-[90] bg-oppolia-primary transition-transform duration-700 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full pt-32 px-8 pb-10 overflow-y-auto">
          <nav className="flex flex-col space-y-6">
            {mainNavigation.map((item) => (
              <div key={item.title} className="flex flex-col border-b border-white/10 pb-6">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="text-2xl font-serif text-white hover:text-oppolia-accent transition-colors"
                    onClick={() => !item.children && setIsMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <button 
                      onClick={() => toggleMobileSubmenu(item.title)}
                      className="p-2 text-white"
                    >
                      <svg 
                        className={cn("w-5 h-5 transition-transform duration-300", expandedMobileMenu === item.title && "rotate-180")}
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
                
                <div 
                  className={cn(
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    expandedMobileMenu === item.title ? "max-h-[800px] mt-6 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="flex flex-col space-y-6 pl-4 border-l border-white/20">
                    {item.children?.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        className="group flex flex-col"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="text-sm uppercase tracking-widest text-white/70 group-hover:text-oppolia-accent transition-colors">
                          {child.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>
          
          <div className="mt-12 pt-10 border-t border-white/10 flex flex-col space-y-4">
            <Button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                openQuoteModal();
              }}
              className="w-full bg-oppolia-accent text-white h-14 uppercase tracking-widest text-[11px] font-semibold rounded-none border-none"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>

      <div 
        className={cn(
          "fixed inset-0 bg-black/40 z-[95] transition-opacity duration-500 pointer-events-none lg:block hidden",
          activeMenu ? "opacity-100 backdrop-blur-sm" : "opacity-0"
        )}
      />

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
