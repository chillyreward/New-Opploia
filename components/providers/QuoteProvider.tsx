"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { QuoteModal } from "@/components/ui/QuoteModal";

interface QuoteContextType {
  openQuoteModal: (productName?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState<string | undefined>(undefined);

  const openQuoteModal = (name?: string) => {
    setProductName(name);
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal, closeQuoteModal }}>
      {children}
      <QuoteModal 
        isOpen={isOpen} 
        onClose={closeQuoteModal} 
        productName={productName} 
      />
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return context;
}
