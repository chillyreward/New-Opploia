import { modernKitchenPitches } from "@/lib/data/modern-kitchen-data";
import { PitchSection } from "@/components/products/PitchSection";

export const metadata = {
  title: "Modern Kitchen Collections | Oppolia Woodworths",
  description: "Explore our curated pitches of modern kitchen designs, featuring high-gloss lacquer, minimalist wood, and high-end island solutions.",
};

export default function ModernKitchenListing() {
  return (
    <main className="w-full bg-oppolia-background pt-32">
      {/* Page Header */}
      <section className="py-24 container mx-auto px-6 md:px-12 text-center">
        <span className="block text-[10px] uppercase tracking-[0.4em] text-oppolia-accent mb-8 font-bold">
          The Kitchen Collection
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-oppolia-primary mb-12 tracking-tighter">
          Modern Kitchens
        </h1>
        <p className="font-sans text-lg md:text-xl text-black/60 max-w-3xl mx-auto font-light leading-relaxed">
          A curated ecosystem of premium materials, precise engineering, and uncompromising architectural design. 
          Discover the collection through our curated lifestyle pitches.
        </p>
      </section>

      {/* Pitches List */}
      <div className="flex flex-col">
        {modernKitchenPitches.map((pitch, index) => (
          <PitchSection 
            key={index} 
            pitch={pitch} 
            basePath="/products/kitchen/modern-kitchen" 
          />
        ))}
      </div>

      {/* Contact Section */}
      <section className="py-32 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 italic">
            Bring your vision to life.
          </h2>
          <p className="font-sans text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Our architectural specialists are ready to help you customize any of these modern collections for your residence.
          </p>
          <a 
            href="/contact/business-meeting-reservations"
            className="inline-flex items-center justify-center px-12 py-5 border border-white text-white font-label-caps tracking-[0.2em] hover:bg-white hover:text-oppolia-primary transition-all duration-300 uppercase text-xs"
          >
            Book Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
