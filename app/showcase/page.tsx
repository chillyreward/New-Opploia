import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const showcaseCategories = [
  {
    title: "Home Cases",
    href: "/home-cases",
    image: "https://www.oppoliahome.com/wp-content/uploads/2025/12/home-cases-banner.webp",
    description: "Explore our premium residential projects, bringing world-class cabinetry and fitted furniture to homes across Africa."
  },
  {
    title: "Commercial Projects",
    href: "/commercial-projects",
    image: "https://www.oppoliahome.com/wp-content/uploads/2025/12/commercial-project-banner.webp",
    description: "Delivering large-scale, high-quality cabinetry and custom interior solutions for developers, hoteliers, and commercial builders in Kenya."
  }
];

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Showcase
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Discover our portfolio of completed projects.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {showcaseCategories.map((category) => (
            <div key={category.title} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-neutral-100">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Link href={category.href}>
                    <Button variant="outline" className="bg-white/90 border-none text-black hover:bg-white px-8">
                      View Projects
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex flex-col flex-grow text-center">
                <h2 className="text-2xl font-serif text-oppolia-primary mb-3">
                  {category.title}
                </h2>
                <p className="text-oppolia-text/70 text-sm font-light leading-relaxed mb-6 flex-grow max-w-md mx-auto">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
