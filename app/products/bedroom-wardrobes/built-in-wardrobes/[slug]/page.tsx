import { builtInWardrobeProducts } from "@/lib/data/built-in-bedroom-wardrobes-data";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";
import { ProductLeadSection } from "@/components/products/ProductLeadSection";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return builtInWardrobeProducts.map((product) => ({
    slug: product.slug,
  }));
}

export default async function BuiltInWardrobeProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = builtInWardrobeProducts.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="w-full min-h-screen bg-oppolia-background flex items-center justify-center pt-24">
        <div className="text-center px-6">
          <h1 className="font-serif text-4xl text-oppolia-primary mb-6">Product Not Found</h1>
          <p className="font-sans text-black/60 mb-10 max-w-md mx-auto">
            The built-in bedroom-wardrobes collection you are looking for may have been moved or is currently unavailable.
          </p>
          <Link 
            href="/products/bedroom-wardrobes/built-in-wardrobes"
            className="inline-flex items-center justify-center px-10 py-4 border border-oppolia-primary text-oppolia-primary font-label-caps tracking-[0.2em] hover:bg-oppolia-primary hover:text-white transition-all duration-300 uppercase text-xs"
          >
            Back to Collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-oppolia-background pt-24">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-6 md:px-12 py-8">
        <nav className="flex text-[10px] uppercase tracking-[0.2em] text-black/40">
          <Link href="/" className="hover:text-oppolia-accent transition-colors">Home</Link>
          <span className="mx-4">/</span>
          <Link href="/products/bedroom-wardrobes" className="hover:text-oppolia-accent transition-colors">Wardrobe</Link>
          <span className="mx-4">/</span>
          <Link href="/products/bedroom-wardrobes/built-in-wardrobes" className="hover:text-oppolia-accent transition-colors">Built-In Wardrobes</Link>
          <span className="mx-4">/</span>
          <span className="text-black/80">{product.code}</span>
        </nav>
      </div>

      {/* Product Content */}
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 pb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
        {/* Large Hero Image */}
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
            <SafeImage
              src={product?.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <div className="mb-6 flex items-center space-x-3">
            <span className="px-3 py-1 bg-oppolia-primary/5 text-oppolia-primary text-[10px] uppercase tracking-widest font-bold">
              Built-In Wardrobes
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">
              {product.code}
            </span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-6xl text-oppolia-primary mb-10 leading-tight tracking-tight">
            {product.name}
          </h1>
          
          <div className="w-16 h-px bg-oppolia-accent mb-10"></div>
          
          <p className="font-sans text-lg text-black/70 leading-relaxed mb-12 italic">
            {product.description}
          </p>
          
          <div className="flex flex-col space-y-4">
            <RequestQuoteButton 
              productName={product.name}
              className="w-full py-6 text-[11px] font-semibold tracking-[0.3em] uppercase bg-oppolia-primary text-white hover:bg-oppolia-accent hover:-translate-y-1 transition-all duration-500 shadow-lg hover:shadow-oppolia-accent/30"
            />
            <a 
              href={product.productUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block text-center text-[10px] uppercase tracking-[0.2em] text-black/40 hover:text-oppolia-accent transition-colors py-4 border border-transparent hover:border-black/5 rounded-sm"
            >
              View Global Specifications
            </a>
          </div>
        </div>
      </div>

      <ProductLeadSection productName={product.name} />

      {/* Recommended/Back CTA */}
      <section className="py-24 border-t border-black/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-2xl text-oppolia-primary mb-8 italic">
            Architectural harmony.
          </h2>
          <Link 
            href="/products/bedroom-wardrobes/built-in-wardrobes"
            className="inline-flex items-center space-x-4 group"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-black/60 group-hover:text-black transition-colors font-medium">
              Return to Built-In Wardrobes
            </span>
            <div className="w-8 h-[1px] bg-black/20 group-hover:w-12 group-hover:bg-black transition-all"></div>
          </Link>
        </div>
      </section>
    </main>
  );
}
