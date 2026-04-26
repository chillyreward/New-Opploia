import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const gallery = [
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/Equipment.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/Equipment-1.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/Capacity.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System-1.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2023/09/Strict-Quality-Control-Team.webp"
];

export default function VideoLibraryPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Visual Library
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Explore the precision, the process, and the people behind Oppolia Woodworths through our curated collection of manufacturing and project imagery.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gallery.map((src, idx) => (
            <div key={idx} className="relative aspect-video overflow-hidden bg-neutral-100 group shadow-sm hover:shadow-xl transition-shadow duration-500">
              <Image 
                src={src} 
                alt={`Factory Gallery ${idx + 1}`} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Redirect back to factory tour */}
      <section className="pb-24 text-center">
        <Link href="/factory-tour">
          <Button variant="outline" className="px-10 h-14 uppercase tracking-widest text-xs">
            Back to Factory Tour
          </Button>
        </Link>
      </section>
    </div>
  );
}
