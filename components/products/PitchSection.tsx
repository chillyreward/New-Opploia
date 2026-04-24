import { Pitch } from "@/lib/data/modern-kitchen-data";
import { ProductCard } from "./ProductCard";

interface PitchSectionProps {
  pitch: Pitch;
  basePath: string;
}

export function PitchSection({ pitch, basePath }: PitchSectionProps) {
  return (
    <section className="py-20 border-t border-black/5 last:border-b-0">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-oppolia-primary mb-4 italic">
            {pitch.title}
          </h2>
          <p className="font-sans text-sm md:text-base text-black/60 uppercase tracking-[0.2em] font-medium max-w-2xl">
            {pitch.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {pitch.products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              basePath={basePath}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
