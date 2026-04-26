import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    title: "The Future of Kitchen Design in Kenya",
    excerpt: "Discover the latest trends in luxury kitchen cabinetry and how modern technology is reshaping the culinary heart of the home.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/03/Two-Tone-Luxury-Style-Kitchen-Cabinets1-768x470.webp",
    date: "April 12, 2026"
  },
  {
    title: "Maximizing Space: Custom Wardrobe Solutions",
    excerpt: "Tips from our design experts on how to create a walk-in closet that balances organization with high-end aesthetic appeal.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2023/06/dark-grey-custom-built-in-closet-with-island-obw23-m04-768x470.webp",
    date: "March 28, 2026"
  }
];

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Design & Living
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Insights, trends, and inspiration from the world of Oppolia Woodworths. Elevating your understanding of luxury interiors.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {articles.map((article, idx) => (
            <div key={idx} className="bg-white flex flex-col group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={article.image} 
                  alt={article.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-12">
                <span className="text-[10px] uppercase tracking-widest text-oppolia-accent font-bold mb-4 block">{article.date}</span>
                <h2 className="text-2xl font-serif text-oppolia-primary mb-4 group-hover:text-oppolia-accent transition-colors">{article.title}</h2>
                <p className="text-neutral-500 font-light text-sm leading-relaxed mb-8">{article.excerpt}</p>
                <span className="text-[10px] uppercase tracking-widest text-oppolia-primary font-bold border-b border-oppolia-primary pb-1">Read More</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
