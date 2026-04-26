import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";

const images = {
  capacity: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Capacity.webp",
  equipment: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Equipment.webp",
  equipment1: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Equipment-1.webp",
  system: "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System.webp",
  system1: "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System-1.webp",
  suppliers: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Quality-Suppliers.webp"
};

const metrics = [
  { label: "Years Experience", value: "10+" },
  { label: "Manufacturing Rank", value: "TOP" },
  { label: "Annual Production (Sq.m)", value: "1.4M" },
  { label: "Countries Served", value: "100+" },
  { label: "Global Projects", value: "2,700+" },
  { label: "Daily Production Cap", value: "25,000+" }
];

export default function FactoryTourPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        <Image
          src={images.system}
          alt="Explore Our Manufacturing Strength"
          fill
          className="object-cover object-center opacity-40 mix-blend-luminosity"
          priority
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Manufacturing Strength
          </h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
            World-class production capabilities bringing premium European standards to large-scale African developments.
          </p>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-20 bg-neutral-50 border-b border-neutral-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {metrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center">
                <span className="text-4xl font-serif text-oppolia-accent mb-2">{metric.value}</span>
                <span className="text-xs uppercase tracking-widest text-neutral-500 font-medium">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Capacity */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Mass Customization Capacity</h2>
            <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
            <p className="text-neutral-600 font-light leading-relaxed mb-8 text-lg">
              Oppolia's daily production capacity exceeds:
            </p>
            <ul className="space-y-6">
              <li className="flex items-center text-neutral-800">
                <div className="w-12 text-2xl font-serif text-oppolia-accent mr-4">4K+</div>
                <div className="uppercase tracking-widest text-xs font-medium">Kitchen Cabinets</div>
              </li>
              <li className="flex items-center text-neutral-800">
                <div className="w-12 text-2xl font-serif text-oppolia-accent mr-4">17K+</div>
                <div className="uppercase tracking-widest text-xs font-medium">Wardrobes</div>
              </li>
              <li className="flex items-center text-neutral-800">
                <div className="w-12 text-2xl font-serif text-oppolia-accent mr-4">3K+</div>
                <div className="uppercase tracking-widest text-xs font-medium">Bathroom Cabinets</div>
              </li>
              <li className="flex items-center text-neutral-800">
                <div className="w-12 text-2xl font-serif text-oppolia-accent mr-4">12K+</div>
                <div className="uppercase tracking-widest text-xs font-medium">Interior Doors</div>
              </li>
            </ul>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden shadow-lg">
            <Image src={images.capacity} alt="Factory Capacity" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Advanced Equipment */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Advanced German & Italian Machinery</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-8" />
            <p className="text-neutral-400 font-light leading-relaxed text-lg">
              Our automated production lines minimize human error and ensure precision cutting, edge-banding, and drilling, resulting in flawless custom cabinetry.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-sm overflow-hidden">
              <Image src={images.equipment} alt="Advanced Equipment" fill className="object-cover" />
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden">
              <Image src={images.equipment1} alt="Automated Production" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Materials */}
      <section className="py-24 px-6 md:px-12 container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">World-Wide Top Suppliers</h2>
        <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-8" />
        <p className="text-neutral-600 font-light leading-relaxed max-w-3xl mx-auto mb-16 text-lg">
          We select high-quality materials and accessories from world-wide top suppliers. This ensures that every Oppolia product delivered to Kenya meets rigorous longevity and performance standards.
        </p>
        <div className="relative w-full max-w-5xl mx-auto aspect-[3/1] bg-neutral-50 p-8 rounded-sm">
          <Image src={images.suppliers} alt="Quality Suppliers" fill className="object-contain mix-blend-multiply p-8" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white border-t border-neutral-100 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif mb-6 text-neutral-900">Experience the Quality</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto mb-10 font-light text-lg">
            Whether you are a homeowner, developer, or designer, our team is ready to discuss how our manufacturing capabilities can serve your next project.
          </p>
          <RequestQuoteButton className="bg-black text-white px-10 h-14 uppercase tracking-widest text-xs hover:bg-oppolia-accent">
            Book a Consultation
          </RequestQuoteButton>
        </div>
      </section>
    </div>
  );
}
