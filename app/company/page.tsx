import Image from "next/image";
import Link from "next/link";

const companyCards = [
  {
    title: "About Oppolia",
    href: "/about",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-whole-house-design.webp",
    description: "Learn about our heritage of architectural excellence and our commitment to premium whole-house customization in Kenya."
  },
  {
    title: "Factory Tour",
    href: "/factory-tour",
    image: "https://www.oppoliahome.com/wp-content/uploads/2025/08/oppolia-factory.webp",
    description: "Explore our world-class manufacturing facilities where precision engineering meets artisanal craftsmanship."
  },
  {
    title: "Quality & After Sales",
    href: "/quality-after-sales",
    image: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Strict-Quality-Control-Team.webp",
    description: "Our dedication to European standards, rigorous testing, and lifetime support for your interior investment."
  },
  {
    title: "Our Team",
    href: "/team",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsUPBkc4dYJPwYRtJ3fpizlGPm1MoSPdSZJIjbTGRhtSouwmQt1Hw46puH1nlqEadVVlrhF4VT4eippdel7zT53pQoGA8XTLT82GxMjzbU70XxX1ccxYV6F2g6wYkVDgE2WWpK2oS_tkCebSri9J0MtJvjiEk00aq7phpvPj9B-prkLcV7JSaVsaWcSY4JiCsyKStsogD4frgmRQNMw3Q0wkzRbtX8GzgK6aiQRwuP7-9y3TdodhGBLaQm0aXAgtA2UWC6ZtevH_w",
    description: "Meet the design experts and project managers bringing international luxury to Kenyan living spaces."
  }
];

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Our Company
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            A legacy of precision and design excellence. Discover the foundation of Oppolia Woodworths Kenya.
          </p>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {companyCards.map((card) => (
            <Link key={card.title} href={card.href} className="group flex flex-col bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-neutral-100">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <div className="p-8 md:p-12">
                <h2 className="text-2xl font-serif text-oppolia-primary mb-4 group-hover:text-oppolia-accent transition-colors">
                  {card.title}
                </h2>
                <p className="text-oppolia-text/70 text-sm font-light leading-relaxed mb-8">
                  {card.description}
                </p>
                <span className="text-[10px] uppercase tracking-widest text-oppolia-accent font-bold">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
