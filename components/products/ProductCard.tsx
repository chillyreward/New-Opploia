import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/data/modern-kitchen-data";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  basePath: string;
}

export function ProductCard({ product, basePath }: ProductCardProps) {
  return (
    <Link 
      href={`${basePath}/${product.slug}`}
      className="group flex flex-col bg-white overflow-hidden transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </div>
      
      <div className="pt-6 pb-8 px-2">
        <span className="block text-[10px] uppercase tracking-[0.2em] text-oppolia-accent mb-2 font-semibold">
          {product.code}
        </span>
        <h3 className="font-serif text-lg text-oppolia-primary group-hover:text-oppolia-accent transition-colors duration-300 leading-snug">
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
