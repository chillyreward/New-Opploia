import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description?: string;
  className?: string;
}

export function PageHero({ title, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative py-20 bg-gray-50 border-b border-gray-200",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <nav className="mb-4 text-sm text-gray-500 uppercase tracking-wider">
            Oppolia Woodworths / {title}
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-gray-600 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
