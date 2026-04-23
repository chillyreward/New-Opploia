import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <PageHero 
        title="Welcome to OPPOLIA Woodworths Kenya"
        description="Transforming homes with premium custom woodworks and whole-home solutions. Our official platform foundation is now ready."
      />
      
      <section className="section-padding container">
        <SectionHeading 
          title="Premium Design Solutions"
          subtitle="Explore our range of high-end products designed for the modern Kenyan home."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border rounded-lg bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Kitchen Cabinets</h3>
            <p className="text-gray-600 mb-6">Modern, Island, U-Shape, L-Shape, and more bespoke designs.</p>
            <Button asChild className="w-full">
              <Link href="/products/kitchen">View Kitchens</Link>
            </Button>
          </div>
          
          <div className="p-8 border rounded-lg bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Wardrobes & Bedrooms</h3>
            <p className="text-gray-600 mb-6">Custom walk-in closets, hinged doors, and sliding door solutions.</p>
            <Button asChild className="w-full">
              <Link href="/products/bedroom">View Wardrobes</Link>
            </Button>
          </div>
          
          <div className="p-8 border rounded-lg bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Whole Home Solutions</h3>
            <p className="text-gray-600 mb-6">Integrated design solutions for every corner of your living space.</p>
            <Button asChild className="w-full">
              <Link href="/products/whole-home-solutions">Explore More</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white text-center">
        <div className="container">
          <h2 className="text-3xl font-bold mb-6">Ready to start your project?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Book a business meeting or download our free catalog to see what's possible with Oppolia.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" className="bg-white text-black hover:bg-gray-100">
              <Link href="/free-catalog">Download Catalog</Link>
            </Button>
            <Button className="border border-white bg-transparent hover:bg-white/10">
              <Link href="/contact/business-meeting-reservations">Book Reservation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
