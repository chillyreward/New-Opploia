import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";

const projects = [
  {
    id: "commercial-project-01",
    title: "White Kitchen with Peninsula Project in Nairobi, Kenya",
    link: "/commercial-projects/commercial-project-01",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/Modern-living-room-with-wooden-fluted-wall-panels-Congo-project-2.webp",
    description: "A commercial-style project reference with custom cabinetry and premium fitted interior planning."
  },
  {
    id: "commercial-project-02",
    title: "Minimalist Studio Apartment with White Cabinets",
    link: "/commercial-projects/commercial-project-02",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/modern-gray-living-room-Ethiopia-project.webp",
    description: "A compact project concept featuring white cabinetry, minimalist interior styling, and efficient storage."
  },
  {
    id: "commercial-project-03",
    title: "Contemporary Kitchen and Bathroom Project",
    link: "/commercial-projects/commercial-project-03",
    image: "https://www.oppoliahome.com/wp-content/uploads/2026/04/Dark-Gray-Handle-Less-Kitchen-Cabinets-with-Island-Accra-Project-1.webp",
    description: "A contemporary commercial project combining kitchen cabinetry, bathroom vanities, and full interior coordination."
  }
];

const categories = ["All", "Hotel", "Apartment", "Office", "Retail", "Commercial Interior"];

export default function CommercialProjectsPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        <Image
          src="https://www.oppoliahome.com/wp-content/uploads/2025/12/commercial-project-banner.webp"
          alt="Commercial Projects"
          fill
          className="object-cover object-center opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wide uppercase">Commercial Projects</h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed">
            Delivering large-scale, high-quality cabinetry and custom interior solutions for developers, hoteliers, and commercial builders in Kenya.
          </p>
        </div>
      </section>

      {/* Showcase Grid Section */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-none border border-neutral-200 text-xs tracking-widest uppercase transition-all duration-300 ${
                index === 0 
                  ? "bg-neutral-900 text-white border-neutral-900" 
                  : "bg-transparent text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 mt-12">
          {projects.map((project, idx) => (
            <div 
              key={project.id} 
              className={`group flex flex-col ${
                idx % 2 !== 0 ? "md:mt-16" : ""
              } ${
                idx % 3 === 2 ? "lg:-mt-8" : ""
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8 bg-neutral-100 shadow-sm transition-shadow duration-500 group-hover:shadow-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Link href={project.link}>
                    <Button variant="outline" className="bg-white/90 border-none text-black hover:bg-white px-8 uppercase tracking-widest text-xs">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex flex-col flex-grow relative">
                <h3 className="text-2xl font-serif text-neutral-900 mb-4 leading-snug group-hover:text-oppolia-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-neutral-500 text-sm font-light leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex items-center text-[10px] tracking-widest uppercase text-oppolia-accent mt-auto group-hover:text-oppolia-primary transition-colors">
                  <span className="w-8 h-[1px] bg-oppolia-accent mr-3 group-hover:w-12 group-hover:bg-oppolia-primary transition-all duration-300" />
                  Explore Project
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Partner With Us</h2>
          <p className="text-neutral-600 mb-10 leading-relaxed font-light">
            Looking for a reliable manufacturing partner for your next commercial development? Contact our B2B team to discuss volume pricing, custom specifications, and supply chain logistics.
          </p>
          <RequestQuoteButton className="bg-black text-white px-10 h-14 text-xs tracking-widest uppercase hover:bg-oppolia-accent">
            Schedule B2B Consultation
          </RequestQuoteButton>
        </div>
      </section>
    </div>
  );
}
