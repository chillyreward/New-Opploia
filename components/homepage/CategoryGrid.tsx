import { homepageData } from "@/lib/data/homepage";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { categoryImages } from "@/lib/data/image-maps/categoryImages";

// Map to our new local category images based on the item title/href
const getCategoryImage = (href: string, fallback: string) => {
  if (href.includes("kitchen")) return categoryImages.kitchen;
  if (href.includes("bedroom-wardrobes")) return categoryImages.wardrobe;
  if (href.includes("bathroom")) return categoryImages.bathroom;
  if (href.includes("doors-windows")) return categoryImages.doorsWindows;
  if (href.includes("home-solutions")) return categoryImages.wholeHouse;
  if (href.includes("furniture")) return categoryImages.furniture;
  return fallback;
};

export function CategoryGrid() {
  const { categoryGrid } = homepageData;

  return (
    <section className="w-full max-w-container-max mx-auto px-8 md:px-16 my-section-gap">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24">
        <div className="max-w-2xl">
          <span className="block font-label-caps text-label-caps text-oppolia-accent mb-stack-sm uppercase">
            {categoryGrid.label}
          </span>
          <h2 className="font-headline-lg text-headline-lg text-oppolia-primary">
            {categoryGrid.title}
          </h2>
        </div>
        <Link
          href={categoryGrid.viewAllLink.href}
          className="font-label-caps text-label-caps text-oppolia-primary border-b border-oppolia-primary pb-1 hover:text-oppolia-accent hover:border-oppolia-accent transition-colors duration-300 mt-8 md:mt-0 uppercase tracking-widest"
        >
          {categoryGrid.viewAllLink.text}
        </Link>
      </div>

      {/* Asymmetric Grid Layout */}
      <div className="grid grid-cols-12 gap-8 lg:gap-16">
        {categoryGrid.items.map((item, index) => (
          <div
            key={index}
            className={cn(item.gridClass, "flex flex-col group cursor-pointer", item.wrapperClass)}
          >
            <Link href={item.href} className="flex flex-col">
              <div className={cn("relative w-full overflow-hidden mb-6 bg-gray-200", item.aspectRatio)}>
                <SafeImage
                  src={getCategoryImage(item.href, item.image)}
                  alt={item.title}
                  category={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-headline-md text-headline-md text-oppolia-primary mb-2">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="font-body-md text-body-md text-gray-600">
                      {item.description}
                    </p>
                  )}
                </div>
                {index === 0 && (
                  <span className="material-symbols-outlined text-oppolia-primary group-hover:text-oppolia-accent transition-colors">
                    arrow_forward
                  </span>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
