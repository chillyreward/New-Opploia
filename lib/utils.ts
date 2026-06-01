import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const FALLBACK_IMAGE = "/images/fallback/opolia-placeholder.webp";

export function getProductImage(item: { image?: string } | null | undefined): string {
  if (!item || !item.image || typeof item.image !== 'string' || item.image.trim() === "") {
    return FALLBACK_IMAGE;
  }
  return item.image;
}
