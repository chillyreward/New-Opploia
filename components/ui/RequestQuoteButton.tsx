"use client";

import React from "react";
import { Button, ButtonProps } from "./Button";
import { useQuote } from "@/components/providers/QuoteProvider";

interface RequestQuoteButtonProps extends ButtonProps {
  productName?: string;
}

export function RequestQuoteButton({ productName, className, ...props }: RequestQuoteButtonProps) {
  const { openQuoteModal } = useQuote();

  return (
    <Button 
      onClick={() => openQuoteModal(productName)} 
      className={className}
      {...props}
    >
      {props.children || "Get Free Quote"}
    </Button>
  );
}
