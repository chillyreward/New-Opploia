import Image from "next/image";
import Link from "next/link";

const news = [
  {
    title: "Oppolia Woodworths Expands Presence in Kenya",
    excerpt: "Strengthening our local commitment with new project teams and localized design consultation services for the East African market.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2025/12/home-cases-banner.webp",
    date: "April 20, 2026"
  }
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Company News
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Stay updated with the latest developments, project completions, and corporate milestones of Oppolia Woodworths Kenya.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          {news.map((item, idx) => (
            <div key={idx} className="bg-white grid md:grid-cols-2 gap-8 shadow-sm border border-neutral-100 overflow-hidden group">
              <div className="relative aspect-square md:aspect-auto h-64 md:h-full">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-widest text-oppolia-accent font-bold mb-4 block">{item.date}</span>
                <h2 className="text-2xl font-serif text-oppolia-primary mb-4">{item.title}</h2>
                <p className="text-neutral-500 font-light text-sm leading-relaxed mb-8">{item.excerpt}</p>
                <Link href="#" className="text-[10px] uppercase tracking-widest font-bold text-oppolia-primary border-b border-oppolia-primary w-fit pb-1">
                  Full Story
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
