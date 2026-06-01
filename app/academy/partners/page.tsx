import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industry Partners | WTI Academy",
  description: "WTI Academy is proudly partnered with Woodworths Kenya, Oppolia Home, and Tangaza University College to deliver world-class training.",
};

const partners = [
  {
    name: "Oppolia Home",
    role: "Global Knowledge & Material Partner",
    description: "As Asia's largest cabinetry manufacturer, Oppolia Home provides WTI Academy with cutting-edge training materials, exposure to global interior trends, and access to premium hardware and paneling systems used in the curriculum.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2025/08/oppolia-factory.webp",
    logoText: "OPPOLIA"
  },
  {
    name: "Woodworths Kenya",
    role: "Founding Industry Partner",
    description: "The premier provider of luxury fitted interiors in East Africa. Woodworths provides the primary workshop facilities, master trainers, and direct employment pathways for top-performing academy graduates.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-whole-house-design.webp",
    logoText: "WOODWORTHS"
  },
  {
    name: "Tangaza University College",
    role: "Academic Certification Partner",
    description: "The TVET Section of Tangaza University College ensures that the CCIP curriculum meets rigorous academic standards, providing official accreditation and pedagogical support for the Master Installer & Trainer programme.",
    image: "https://www.oppoliahome.com/wp-content/uploads/2022/11/FULL-CUSTOMIZATION.jpg",
    logoText: "TANGAZA TVET"
  }
];

export default function IndustryPartnersPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Header Section */}
      <section className="bg-neutral-50 py-24 text-center border-b border-neutral-100">
        <div className="container mx-auto px-6">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Strategic Alliances</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 text-neutral-900 leading-tight">
            Our Industry Partners
          </h1>
          <div className="w-16 h-[1px] bg-neutral-200 mx-auto mb-8" />
          <p className="text-xl font-light text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Excellence is built on strong foundations. We collaborate with industry leaders and academic institutions to ensure our training meets the highest global standards.
          </p>
        </div>
      </section>

      {/* Partners Showcase */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="space-y-24">
          {partners.map((partner, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-24`}>
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative aspect-[4/3] shadow-2xl group overflow-hidden rounded-sm">
                <Image 
                  src={partner.image} 
                  alt={partner.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm p-6 text-center border-l-4 border-oppolia-accent">
                    <span className="font-serif text-2xl text-neutral-900 tracking-widest uppercase">{partner.logoText}</span>
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <span className="text-oppolia-accent uppercase tracking-widest text-sm font-medium mb-3 block">
                  {partner.role}
                </span>
                <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 mb-6">
                  {partner.name}
                </h2>
                <div className="w-16 h-[1px] bg-neutral-200 mb-8" />
                <p className="text-neutral-600 font-light text-lg leading-relaxed mb-8">
                  {partner.description}
                </p>
                {/* Placeholder for potential partner link */}
                <span className="text-sm font-medium uppercase tracking-widest text-neutral-900 hover:text-oppolia-accent transition-colors flex items-center cursor-pointer group w-max">
                  Visit Partner Site <span className="material-symbols-outlined ml-2 text-lg group-hover:translate-x-2 transition-transform">arrow_forward</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Future Partners CTA */}
      <section className="bg-neutral-900 text-white py-24 text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <span className="material-symbols-outlined text-5xl text-oppolia-accent mb-6">handshake</span>
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Become a Partner</h2>
          <p className="text-neutral-400 font-light text-lg leading-relaxed mb-10">
            Are you a hardware manufacturer, tool supplier, or construction firm looking to support the professionalization of the cabinetry industry in East Africa? We are always open to strategic alliances.
          </p>
          <Link href="/academy/contact" passHref legacyBehavior>
            <Button className="bg-oppolia-accent text-white hover:bg-white hover:text-neutral-900 px-10 h-14 uppercase tracking-widest text-sm">
              Contact Partnerships
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
