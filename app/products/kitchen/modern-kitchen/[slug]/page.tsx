import { modernKitchenProducts } from "@/lib/data/modern-kitchen-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return modernKitchenProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default function ModernKitchenProductPage({ params }: ProductPageProps) {
  const product = modernKitchenProducts.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="w-full bg-oppolia-background pt-24">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-6 md:px-12 py-8">
        <nav className="flex text-[10px] uppercase tracking-[0.2em] text-black/40">
          <Link href="/" className="hover:text-oppolia-accent transition-colors">Home</Link>
          <span className="mx-4">/</span>
          <Link href="/products/kitchen" className="hover:text-oppolia-accent transition-colors">Kitchen</Link>
          <span className="mx-4">/</span>
          <Link href="/products/kitchen/modern-kitchen" className="hover:text-oppolia-accent transition-colors">Modern Kitchen</Link>
          <span className="mx-4">/</span>
          <span className="text-black/80">{product.code}</span>
        </nav>
      </div>

      {/* Product Content */}
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-32">
        {/* Large Hero Image */}
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 shadow-2xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <span className="block text-xs uppercase tracking-[0.3em] text-oppolia-accent mb-6 font-bold">
            Product Code: {product.code}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-oppolia-primary mb-10 leading-tight">
            {product.name}
          </h1>
          <div className="w-16 h-px bg-oppolia-accent mb-10"></div>
          <p className="font-sans text-lg text-black/70 leading-relaxed mb-12 italic">
            {product.description}
          </p>
          
          <div className="flex flex-col space-y-4">
            <Button className="w-full py-8 text-xs tracking-[0.3em] uppercase bg-oppolia-primary text-white hover:bg-oppolia-accent transition-all duration-500">
              Request Quote
            </Button>
            <a 
              href={product.productUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center text-[10px] uppercase tracking-[0.2em] text-black/40 hover:text-oppolia-accent transition-colors py-4"
            >
              View on global catalog
            </a>
          </div>
        </div>
      </div>

      {/* Recommended/Back CTA */}
      <section className="py-24 bg-black/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-2xl text-oppolia-primary mb-8 italic">
            Explore more from the collection.
          </h2>
          <Link 
            href="/products/kitchen/modern-kitchen"
            className="inline-flex items-center space-x-4 group"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-black/60 group-hover:text-black transition-colors font-medium">
              Return to Modern Kitchens
            </span>
            <div className="w-8 h-[1px] bg-black/20 group-hover:w-12 group-hover:bg-black transition-all"></div>
          </Link>
        </div>
      </section>
    </main>
  );
}
