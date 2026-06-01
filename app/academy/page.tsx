import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { RequestQuoteButton } from "@/components/ui/RequestQuoteButton";
import { Metadata } from "next";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: "WTI Academy | Woodworths Training Institute | Oppolia Kenya",
  description: "Internationally benchmarked cabinetry training. Join the Certified Cabinetry Installer Programme (CCIP) in partnership with Tangaza University College.",
};

const images = {
  hero: "https://www.oppoliahome.com/wp-content/uploads/2025/12/commercial-project-banner.webp",
  workshop: "https://www.oppoliahome.com/wp-content/uploads/2025/08/oppolia-factory.webp",
  certification: "https://www.oppoliahome.com/wp-content/uploads/2022/11/FULL-CUSTOMIZATION.jpg",
};

export default function AcademyOverviewPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <Image
          src={images.hero}
          alt="WTI Academy Training"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Woodworths Training Institute</span>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-6 tracking-tight">
            Certified Cabinetry Installer Programme
          </h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-8" />
          <p className="text-xl font-light opacity-90 leading-relaxed mb-10 max-w-3xl mx-auto">
            Internationally benchmarked training. Practical workshop-based learning. In proud partnership with Tangaza University College TVET Section.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/academy/admissions" passHref legacyBehavior>
              <Button className="bg-oppolia-accent text-white px-10 h-14 uppercase tracking-widest text-xs font-semibold hover:bg-white hover:text-oppolia-primary transition-all duration-300 w-full sm:w-auto border-none">
                Apply Now
              </Button>
            </Link>
            <Link href="/academy/contact" passHref legacyBehavior>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-oppolia-primary px-10 h-14 uppercase tracking-widest text-xs font-semibold w-full sm:w-auto transition-all duration-300">
                Contact Admissions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <RevealSection delay={100}>
        <section className="py-24 px-6 md:px-12 container mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">The Academy</span>
              <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6 leading-tight">Elevating Industry Standards</h2>
              <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
              <p className="text-neutral-600 font-light leading-relaxed mb-6 text-lg">
                The Woodworths Training Institute (WTI) is dedicated to professionalizing the cabinetry installation industry in Kenya and across East Africa.
              </p>
              <p className="text-neutral-600 font-light leading-relaxed text-lg">
                Through rigorous, practical, workshop-based learning, we equip our students with the precise technical skills and modern methodologies required to install premium European-style cabinetry to the highest international standards.
              </p>
            </div>
            <div className="relative aspect-[4/3] md:aspect-square shadow-xl group overflow-hidden">
              <Image src={images.workshop} alt="Practical Workshop Training" fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Programmes Section */}
      <RevealSection delay={100}>
        <section className="py-32 bg-neutral-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Certification Levels</span>
              <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6 tracking-tight">Industry Certification Pathway</h2>
              <div className="w-16 h-[1px] bg-oppolia-accent mx-auto" />
              <p className="mt-8 text-neutral-600 font-light text-lg">
                A structured progression designed to take you from foundational basics to master-level site leadership and training.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {/* Tier 1 */}
              <Link href="/academy/foundation" className="group bg-white p-10 shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-oppolia-accent/20 flex flex-col h-full transform hover:-translate-y-2">
                <div className="text-oppolia-accent text-[10px] uppercase tracking-widest font-bold mb-3">TIER 1</div>
                <h3 className="text-3xl font-serif mb-4 text-neutral-900 group-hover:text-oppolia-accent transition-colors">Foundation Installer</h3>
                <div className="text-neutral-500 text-sm mb-6 pb-6 border-b border-neutral-100 flex items-center">
                  <span className="material-symbols-outlined text-base mr-2 text-oppolia-accent">schedule</span>
                  8 Weeks Duration
                </div>
                <p className="text-neutral-600 font-light leading-relaxed mb-8 flex-grow">
                  Master the basics of trade safety, technical drawings, site preparation, and standard kitchen and wall cabinet installation.
                </p>
                <div className="text-[11px] font-bold uppercase tracking-widest text-neutral-900 group-hover:text-oppolia-accent flex items-center transition-colors mt-auto">
                  View Programme <span className="material-symbols-outlined ml-2 text-lg transform group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </div>
              </Link>

              {/* Tier 2 */}
              <Link href="/academy/professional" className="group bg-neutral-900 p-10 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative overflow-hidden transform hover:-translate-y-2 lg:-mt-6 lg:mb-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-oppolia-accent/10 rounded-bl-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150" />
                <div className="text-oppolia-accent text-[10px] uppercase tracking-widest font-bold mb-3 relative z-10">TIER 2</div>
                <h3 className="text-3xl font-serif mb-4 text-white relative z-10">Professional Installer</h3>
                <div className="text-neutral-400 text-sm mb-6 pb-6 border-b border-neutral-800 flex items-center relative z-10">
                  <span className="material-symbols-outlined text-base mr-2 text-oppolia-accent">schedule</span>
                  12 Weeks Duration
                </div>
                <p className="text-neutral-300 font-light leading-relaxed mb-8 flex-grow relative z-10">
                  Advance your skills with wardrobes, vanities, decorative panels, utility cabinetry, and rigorous quality control standards.
                </p>
                <div className="text-[11px] font-bold uppercase tracking-widest text-white group-hover:text-oppolia-accent flex items-center transition-colors mt-auto relative z-10">
                  View Programme <span className="material-symbols-outlined ml-2 text-lg transform group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </div>
              </Link>

              {/* Tier 3 */}
              <Link href="/academy/master" className="group bg-white p-10 shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-oppolia-accent/20 flex flex-col h-full transform hover:-translate-y-2">
                <div className="text-oppolia-accent text-[10px] uppercase tracking-widest font-bold mb-3">TIER 3</div>
                <h3 className="text-3xl font-serif mb-4 text-neutral-900 group-hover:text-oppolia-accent transition-colors">Master Installer & Trainer</h3>
                <div className="text-neutral-500 text-sm mb-6 pb-6 border-b border-neutral-100 flex items-center">
                  <span className="material-symbols-outlined text-base mr-2 text-oppolia-accent">schedule</span>
                  16 Weeks Duration
                </div>
                <p className="text-neutral-600 font-light leading-relaxed mb-8 flex-grow">
                  Develop leadership capabilities. Focus on site supervision, advanced installations, estimation, business skills, and mentorship.
                </p>
                <div className="text-[11px] font-bold uppercase tracking-widest text-neutral-900 group-hover:text-oppolia-accent flex items-center transition-colors mt-auto">
                  View Programme <span className="material-symbols-outlined ml-2 text-lg transform group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Partnership Section */}
      <RevealSection delay={200}>
        <section className="py-24 px-6 md:px-12 container mx-auto mb-16">
          <div className="bg-neutral-900 text-white flex flex-col md:flex-row overflow-hidden shadow-2xl">
            <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <span className="text-xs tracking-widest uppercase text-oppolia-accent font-medium mb-4 block">Strategic Partnership</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Tangaza University College TVET</h2>
              <div className="w-16 h-[1px] bg-oppolia-accent mb-8" />
              <p className="text-neutral-300 font-light leading-relaxed mb-10 text-lg">
                Our CCIP certification is proudly offered in partnership with Tangaza University College TVET Section, ensuring academic rigor meets practical industry excellence.
              </p>
              <Link href="/academy/partners" passHref legacyBehavior>
                <Button className="bg-white text-neutral-900 hover:bg-oppolia-accent hover:text-white px-8 self-start h-14 uppercase tracking-widest text-[11px] font-bold transition-all duration-300">
                  Learn About Our Partners
                </Button>
              </Link>
            </div>
            <div className="md:w-1/2 relative min-h-[400px]">
              <Image src={images.certification} alt="Tangaza University Partnership" fill className="object-cover" />
            </div>
          </div>
        </section>
      </RevealSection>

    </div>
  );
}
