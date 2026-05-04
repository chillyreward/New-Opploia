import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";

const images = {
  hero: "https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-whole-house-design.webp",
  story: "https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-interior-design4.webp",
  factory: "https://www.oppoliahome.com/wp-content/uploads/2025/08/oppolia-factory.webp",
  designer: "https://www.oppoliahome.com/wp-content/uploads/2022/11/Italian-designer.jpg",
  customization: "https://www.oppoliahome.com/wp-content/uploads/2022/11/FULL-CUSTOMIZATION.jpg",
  awards: [
    "https://www.oppoliahome.com/wp-content/uploads/2025/05/22%E5%B9%B4A-design-award.webp",
    "https://www.oppoliahome.com/wp-content/uploads/2025/05/168607-certificate-24-25-ADESIGN-AWARD.webp",
    "https://www.oppoliahome.com/wp-content/uploads/2025/06/25%E5%B9%B4%E6%9F%8F%E6%9E%97%E5%A5%96.webp"
  ]
};

const timeline = [
  { period: "1990s", title: "The Early Days", description: "Established our roots in premium cabinetry manufacturing, focusing on quality materials and craftsmanship." },
  { period: "2000s", title: "Rapid Development Period", description: "Expanded product lines to include bedroom-wardrobes, doors, and full interior solutions. Introduced advanced European machinery." },
  { period: "2010s", title: "Go Global and Go Public", description: "Began international expansion, exporting to over 100 countries and partnering with global top-tier suppliers." },
  { period: "2020s", title: "Keep Growing", description: "Focusing on smart home integration, sustainable practices, and establishing localized presence in key markets like Kenya." }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src={images.hero}
          alt="About Oppolia Woodworths"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block">About Us</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">
            Oppolia Woodworths
          </h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-8" />
          <p className="text-xl font-light opacity-90 leading-relaxed">
            Elevating African living spaces with world-class, premium whole-house customization.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Brand Story</span>
            <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 mb-6 leading-tight">Bringing Premium Customization to Kenya</h2>
            <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
            <p className="text-neutral-600 font-light leading-relaxed mb-6 text-lg">
              Oppolia Woodworths is dedicated to providing Kenyan homeowners, developers, and designers with access to world-class fitted interiors.
            </p>
            <p className="text-neutral-600 font-light leading-relaxed text-lg">
              We specialize in premium whole-house customization, offering high-end cabinetry, luxurious bedroom-wardrobes, vanities, interior doors, and bespoke furniture solutions designed to transform any space into a masterpiece of modern living.
            </p>
          </div>
          <div className="relative aspect-[4/5] md:aspect-square">
            <Image src={images.story} alt="Brand Story" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Kenya Market Focus & Global Strength */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16">
          <div className="bg-white p-10 md:p-16 shadow-sm">
            <div className="relative w-16 h-16 mb-8 rounded-full overflow-hidden">
              <Image src={images.customization} alt="Kenya Market Focus" fill className="object-cover" />
            </div>
            <h3 className="text-2xl font-serif mb-4">Kenya Market Focus</h3>
            <p className="text-neutral-600 font-light leading-relaxed">
              Localized specifically for the Kenyan context, we understand the unique aesthetic and practical needs of East African developments. Our solutions are designed to suit local climates and architectural styles while maintaining European elegance.
            </p>
          </div>
          <div className="bg-neutral-900 text-white p-10 md:p-16 shadow-xl">
            <div className="relative w-16 h-16 mb-8 rounded-full overflow-hidden">
              <Image src={images.factory} alt="Global Strength" fill className="object-cover" />
            </div>
            <h3 className="text-2xl font-serif mb-4 text-white">Global Manufacturing Strength</h3>
            <p className="text-neutral-300 font-light leading-relaxed">
              Backed by massive global manufacturing capabilities, international design experience, and a complete whole-house product ecosystem. We ensure rapid, reliable delivery without compromising on intricate details or quality.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline / History */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Company History</span>
          <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 mb-6">A Legacy of Excellence</h2>
          <div className="w-16 h-[1px] bg-neutral-200 mx-auto" />
        </div>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-neutral-200 -translate-x-1/2" />
          
          <div className="space-y-16 md:space-y-24">
            {timeline.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 w-4 h-4 rounded-full bg-oppolia-accent -translate-x-1/2 items-center justify-center ring-4 ring-white" />
                
                <div className={`md:w-1/2 mb-8 md:mb-0 ${idx % 2 === 0 ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right'}`}>
                  <span className="text-4xl font-serif text-neutral-300 mb-4 block">{item.period}</span>
                  <h3 className="text-2xl font-serif text-neutral-900 mb-4">{item.title}</h3>
                  <p className="text-neutral-600 font-light leading-relaxed">{item.description}</p>
                </div>
                <div className="md:w-1/2" /> {/* Empty half for spacing */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-neutral-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif mb-12">International Recognition</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-80">
            {images.awards.map((src, idx) => (
              <div key={idx} className="relative w-32 h-32">
                <Image src={src} alt="Award" fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-neutral-900">Transform Your Space Today</h2>
          <p className="text-neutral-500 mb-12 font-light text-xl">
            Book a consultation with our local design experts in Kenya and discover the Oppolia difference.
          </p>
          <RequestQuoteButton className="bg-black text-white px-12 h-16 uppercase tracking-widest text-sm hover:bg-oppolia-accent">
            Book a Consultation
          </RequestQuoteButton>
          
          <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-8 text-neutral-500 font-light text-sm">
            <div className="flex items-center">
              <span className="uppercase tracking-wider">Nairobi Showroom:</span>
              <span className="ml-2 text-neutral-900">Coming Soon</span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-neutral-300 rounded-full" />
            <div className="flex items-center">
              <span className="uppercase tracking-wider">Email:</span>
              <span className="ml-2 text-neutral-900">bwire@oppoliakenya.co.ke</span>
            </div>
            <div className="hidden md:block w-1 h-1 bg-neutral-300 rounded-full" />
            <div className="flex items-center">
              <span className="uppercase tracking-wider">Phone:</span>
              <span className="ml-2 text-neutral-900">+254 724 523 064</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

