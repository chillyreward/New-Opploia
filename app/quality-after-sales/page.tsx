import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const images = {
  hero: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Strict-Quality-Control-Team.webp",
  e1: "https://www.oppoliahome.com/wp-content/uploads/2023/09/E1-2.png",
  afterSales: "https://www.oppoliahome.com/wp-content/uploads/2023/09/After-Sales-Service-Team.webp",
  afterSales2: "https://www.oppoliahome.com/wp-content/uploads/2023/09/After-Sales-Service-Team-3.jpg",
  euroSystem: "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System.webp",
  euroSystem1: "https://www.oppoliahome.com/wp-content/uploads/2023/09/European-Manufacturing-System-1.webp",
  suppliers: "https://www.oppoliahome.com/wp-content/uploads/2023/06/Suppliers.webp",
  qualitySuppliers: "https://www.oppoliahome.com/wp-content/uploads/2023/09/Quality-Suppliers.webp"
};

export default function QualityAfterSalesPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        <Image
          src={images.hero}
          alt="Quality and After Sales"
          fill
          className="object-cover object-center opacity-60"
          priority
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-light mb-4 tracking-wider uppercase">
            Quality & After Sales
          </h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
            Our commitment to European standards, rigorous testing, and lifetime support.
          </p>
        </div>
      </section>

      {/* Safety & Quality Section */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Standards</span>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Safety & Quality</h2>
            <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
            <div className="space-y-6 text-neutral-600 font-light leading-relaxed">
              <p>
                OPPOLIA kitchens and cabinetry comply with stringent international standards for formaldehyde and other volatile organic compounds.
              </p>
              <p>
                All OPPOLIA panels comply with emission class E1 and meet CARB emissions standards. We purchase panels from FSC certified suppliers to ensure environmental sustainability.
              </p>
              <p>
                High quality panels, paints and adhesives are selected from top suppliers, with regular sample tests for monitoring. Every year, OPPOLIA conducts more than 500 tests in equipped labs and third-party testing bodies.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-square bg-neutral-50 rounded-sm overflow-hidden flex items-center justify-center p-8">
              <Image src={images.e1} alt="E1 Standard" fill className="object-contain p-8 mix-blend-multiply" />
            </div>
            <div className="relative aspect-square bg-neutral-50 rounded-sm overflow-hidden">
              <Image src={images.qualitySuppliers} alt="Quality Suppliers" fill className="object-cover mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* European Manufacturing System */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">European Manufacturing System</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mx-auto mb-8" />
            <p className="text-neutral-600 font-light leading-relaxed text-lg">
              The manufacturing system supports mass customization with precision and efficiency. The quality control team oversees every process that affects product quality.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-sm overflow-hidden shadow-sm">
              <Image src={images.euroSystem} alt="Manufacturing System" fill className="object-cover" />
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden shadow-sm">
              <Image src={images.euroSystem1} alt="Manufacturing System Detail" fill className="object-cover" />
            </div>
          </div>
          <div className="mt-16 text-center">
            <div className="relative w-full max-w-4xl mx-auto aspect-[3/1]">
              <Image src={images.suppliers} alt="Global Top Suppliers" fill className="object-contain mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* After Sales Service Team */}
      <section className="py-24 px-6 md:px-12 container mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden">
            <Image src={images.afterSales} alt="After Sales Service" fill className="object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Support</span>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">After Sales Service Team</h2>
            <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
            <p className="text-neutral-600 font-light leading-relaxed mb-8">
              Our dedicated local support team in Kenya ensures your installation is flawless and your investment is protected over time. We provide extensive warranties on cabinetry and hardware, backed by global manufacturing strength.
            </p>
            <ul className="space-y-4 text-sm font-medium text-neutral-800 tracking-wide uppercase">
              <li className="flex items-center">
                <span className="w-4 h-[1px] bg-oppolia-accent mr-4"></span> Professional Installation
              </li>
              <li className="flex items-center">
                <span className="w-4 h-[1px] bg-oppolia-accent mr-4"></span> Long-Term Warranty
              </li>
              <li className="flex items-center">
                <span className="w-4 h-[1px] bg-oppolia-accent mr-4"></span> Rapid Response Support
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-neutral-900 text-center text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif mb-6">Need Assistance?</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-10 font-light text-lg">
            Our Kenya-based customer service team is ready to help with maintenance, warranty claims, or new inquiries.
          </p>
          <Link href="/contact/business-meeting-reservations">
            <Button className="bg-white text-black px-10 h-14 uppercase tracking-widest text-xs hover:bg-neutral-200">
              Request Support
            </Button>
          </Link>
          <div className="mt-8 flex items-center justify-center space-x-8 text-neutral-400 text-sm font-light">
            <p>📞 +254 (0) 700 000 000</p>
            <p>✉️ bwire@oppoliakenya.co.ke</p>
          </div>
        </div>
      </section>
    </div>
  );
}

