import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function ShowroomPage() {
  return (
    <div className="min-h-screen bg-oppolia-background pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-oppolia-primary text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wider uppercase">
            Nairobi Showroom
          </h1>
          <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg font-light opacity-90 leading-relaxed text-neutral-300">
            Experience the tactile quality of Oppolia Woodworths in person. Visit our Twelve Vantage showroom to explore our collections and meet our design team.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] bg-neutral-100 rounded-sm overflow-hidden shadow-2xl">
            <Image 
              src="https://www.oppoliahome.com/wp-content/uploads/2025/12/showroom.webp" 
              alt="Twelve Vantage Showroom" 
              fill 
              className="object-cover"
            />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">Visit Us</span>
            <h2 className="text-3xl md:text-4xl font-serif text-oppolia-primary mb-8">Twelve Vantage Showroom</h2>
            <div className="space-y-6 text-neutral-600 font-light leading-relaxed mb-10">
              <p>Located in the heart of Nairobi, our flagship showroom features full-scale kitchen installations, bedroom-wardrobes systems, and interior door galleries.</p>
              <div className="space-y-2 pt-4">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Address</p>
                <p className="text-lg text-oppolia-primary">Twelve Vantage, Nairobi, Kenya</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">Opening Hours</p>
                <p className="text-lg text-oppolia-primary">Mon - Sat: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
            <Link href="/contact">
              <Button className="bg-oppolia-primary text-white px-10 h-14 uppercase tracking-widest text-xs hover:bg-oppolia-accent border-none">
                Get Directions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
