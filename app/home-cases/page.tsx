import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";

const projects = [
  {
    id: "home-case-01",
    title: "Modern Beige Whole-House Customization Project in Kinshasa, Congo",
    link: "/home-cases/home-case-01",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/Modern-living-room-with-wooden-fluted-wall-panels-Congo-project-2.webp",
    description: "A modern beige whole-house customization case featuring warm tones, fitted furniture, and coordinated room design."
  },
  {
    id: "home-case-02",
    title: "Modern Minimalist Whole-House Customization Project in Addis Ababa, Ethiopia",
    link: "/home-cases/home-case-02",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/modern-gray-living-room-Ethiopia-project.webp",
    description: "A minimalist whole-house interior project with grey tones, modern cabinetry, and clean spatial planning."
  },
  {
    id: "home-case-03",
    title: "Luxury Dark Gray Custom Cabinetry Project in Accra, Ghana",
    link: "/home-cases/home-case-03",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/Dark-Gray-Handle-Less-Kitchen-Cabinets-with-Island-Accra-Project-1.webp",
    description: "A luxury custom cabinetry project with dark gray handleless finishes and a premium kitchen island design."
  }
];

const processSteps = [
  { title: "Site Visit", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/site-visit-on.png" },
  { title: "Design & Order", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/design-order.png" },
  { title: "Precision Production", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/production.png" },
  { title: "Quality Control", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/quality-control.png" },
  { title: "Tracking & Packaging", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/sorting-shipment.png" },
  { title: "Installation & After-sales", image: "https://www.oppoliahome.com/wp-content/uploads/2025/11/installation-after-sales.png" }
];

const supportingImages = [
  "https://www.oppoliahome.com/wp-content/uploads/2025/12/showroom.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/12/certificate1.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/12/certifications.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/12/certifications-1.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/08/index-global-partners1.jpg"
];

const filters = ["All", "Villa", "Apartment", "Kitchen", "Wardrobe", "Whole House"];

export default function HomeCasesPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full bg-neutral-100 flex items-center justify-center overflow-hidden">
        <Image
          src="https://www.oppoliahome.com/wp-content/uploads/2025/12/home-cases-banner.webp"
          alt="Home Cases Hero"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-4 tracking-wide">Home Cases</h1>
          <p className="text-lg md:text-xl font-light max-w-2xl mx-auto opacity-90">
            Explore our premium residential projects, bringing world-class cabinetry and fitted furniture to homes across Africa.
          </p>
        </div>
      </section>

      {/* Filters & Grid Section */}
      <section className="py-20 px-6 md:px-12 container mx-auto">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map((filter, index) => (
            <button
              key={filter}
              className={`px-6 py-2 rounded-full text-sm tracking-wider uppercase transition-colors duration-300 ${
                index === 0 
                  ? "bg-black text-white" 
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {projects.map((project, idx) => (
            <div 
              key={project.id} 
              className={`group cursor-pointer flex flex-col h-full ${
                idx % 2 !== 0 ? "md:mt-16" : ""
              } ${
                idx % 3 === 2 ? "lg:-mt-8" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 w-full mb-8 shadow-sm transition-shadow duration-500 group-hover:shadow-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-grow relative">
                <h3 className="text-2xl font-serif text-neutral-900 mb-4 group-hover:text-oppolia-accent transition-colors duration-300 leading-snug">
                  {project.title}
                </h3>
                <p className="text-neutral-500 text-sm font-light leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                <Link href={project.link} className="inline-block mt-auto">
                  <Button variant="outline" className="w-full tracking-widest uppercase text-xs hover:bg-oppolia-accent hover:text-white transition-all duration-300 border-black/20">
                    View Case Study
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-neutral-900 mb-4">Our Service Process</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mx-auto" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.title} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 relative mb-6 rounded-full bg-white shadow-sm flex items-center justify-center p-6 transition-transform duration-300 hover:-translate-y-2">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-contain p-6"
                  />
                </div>
                <div className="flex items-center justify-center mb-3">
                  <span className="text-oppolia-accent font-serif italic text-lg mr-2">0{index + 1}</span>
                </div>
                <h4 className="text-sm font-medium tracking-wide text-neutral-800">{step.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Images */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-neutral-900 mb-4">Global Standards & Certifications</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {supportingImages.map((src, idx) => (
              <div key={idx} className="relative aspect-square bg-neutral-50 overflow-hidden group">
                <Image
                  src={src}
                  alt={`Supporting Image ${idx + 1}`}
                  fill
                  className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-serif mb-8 italic">Ready to transform your home?</h2>
          <p className="text-white/70 mb-10 font-light text-lg">
            Connect with our design consultants and bring international luxury to your living space.
          </p>
          <RequestQuoteButton className="bg-oppolia-accent text-white px-12 h-14 uppercase tracking-widest text-xs hover:bg-white hover:text-oppolia-primary transition-all duration-300 border-none">
            Get Started
          </RequestQuoteButton>
        </div>
      </section>
    </div>
  );
}
