import Link from "next/link";
import { Product } from "@/lib/data/modern-kitchen-data";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";

interface ProductCardProps {
  product: Product;
  basePath: string;
}

export function ProductCard({ product, basePath }: ProductCardProps) {
  return (
    <Link 
      href={`${basePath}/${product.slug}`}
      className="group flex flex-col bg-transparent overflow-hidden transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 shadow-sm transition-shadow duration-500 group-hover:shadow-xl">
        <SafeImage
          src={product.image}
          alt={product.name}
          category={product.category}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </div>
      
      <div className="pt-6 pb-4 px-1 flex flex-col items-start relative">
        <span className="block text-[10px] uppercase tracking-[0.2em] text-oppolia-accent mb-2 font-medium opacity-80">
          {product.code}
        </span>
        <h3 className="font-serif text-xl text-oppolia-primary transition-colors duration-300 leading-snug line-clamp-2">
          {product.name}
        </h3>
        
        {/* Luxury animated 'Explore' CTA */}
        <div className="mt-5 flex items-center gap-3 overflow-hidden">
          <span className="text-[11px] uppercase tracking-[0.25em] text-oppolia-primary font-semibold transition-colors duration-300 group-hover:text-oppolia-accent">
            Discover
          </span>
          <div className="relative w-8 h-[1px] bg-oppolia-primary/30 group-hover:bg-oppolia-accent transition-colors duration-300 overflow-hidden">
             <div className="absolute top-0 left-0 h-full w-full bg-oppolia-accent transform -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-0" />
          </div>
          <svg 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="square"
            className="text-oppolia-primary group-hover:text-oppolia-accent transform transition-all duration-500 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
          >
            <path d="M12 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    </Link>
  );
}
