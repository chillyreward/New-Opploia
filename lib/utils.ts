import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const FALLBACK_IMAGE = "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp";

export function getProductImage(item: any): string {
  if (!item) return FALLBACK_IMAGE;
  
  const imageSrc = 
    item.image || 
    item.imageUrl || 
    item.src || 
    item.thumbnail || 
    item.coverImage;

  return imageSrc && typeof imageSrc === 'string' && imageSrc.trim() !== "" 
    ? imageSrc 
    : FALLBACK_IMAGE;
}
