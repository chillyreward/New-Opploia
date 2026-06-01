import { Pitch } from "@/lib/data/modern-kitchen-data";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";

interface PitchSectionProps {
  pitch: Pitch;
  basePath: string;
}

export function PitchSection({ pitch, basePath }: PitchSectionProps) {
  return (
    <section className="py-24 border-t border-black/5 last:border-b-0 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-oppolia-primary mb-6 italic tracking-tight">
              {pitch.title}
            </h2>
            <p className="font-sans text-sm md:text-sm text-black/50 uppercase tracking-[0.25em] font-medium leading-relaxed">
              {pitch.subtitle}
            </p>
          </div>
          <div className="hidden md:block w-32 h-[1px] bg-oppolia-primary/20 mb-3" />
        </div>

        {/* Staggered Luxury Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {pitch.products.map((product, idx) => (
            <div 
              key={product.id} 
              className={cn(
                "group relative",
                // Stagger every second item on desktop to create an asymmetrical flow
                idx % 2 !== 0 && "sm:mt-16 lg:mt-24",
                // Make every third item slightly larger or shifted on large screens
                idx % 3 === 2 && "lg:-mt-8"
              )}
            >
              <ProductCard 
                product={product} 
                basePath={basePath}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
