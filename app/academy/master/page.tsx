import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Master Installer & Trainer Programme | WTI Academy",
  description: "Become an industry leader with the Master Installer & Trainer Programme at WTI Academy. 16-week course covering site leadership, advanced installations, and business skills.",
};

const modules = [
  "Advanced Installations",
  "Site Leadership",
  "Team Supervision",
  "Estimation and Quoting",
  "Business Skills",
  "Training and Mentorship",
];

export default function MasterInstallerPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://www.oppoliahome.com/wp-content/uploads/2024/05/alice-interior-design4.webp" 
            alt="Master Installer" 
            fill 
            className="object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30" />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl pt-10">
            <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Tier 3 Certification</span>
            <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight text-white">
              Master Installer & Trainer
            </h1>
            <div className="flex items-center text-neutral-300 mb-8 space-x-6 text-sm uppercase tracking-wider font-medium">
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">schedule</span> 16 Weeks</span>
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">workspace_premium</span> Advanced Level</span>
            </div>
            <p className="text-xl font-light text-neutral-300 leading-relaxed mb-10 max-w-2xl">
              The pinnacle of cabinetry installation training. Develop the leadership, business, and advanced technical skills required to manage complex sites, run your own business, and mentor the next generation of installers.
            </p>
            <div className="flex gap-4">
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="bg-oppolia-accent text-white hover:bg-white hover:text-black px-8 h-12">Apply Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-8">
            <h2 className="text-3xl font-serif mb-8 text-neutral-900">What You Will Learn</h2>
            <div className="w-16 h-[1px] bg-neutral-200 mb-10" />
            
            <p className="text-neutral-600 font-light leading-relaxed mb-12 text-lg">
              This elite 16-week programme is designed for those who aim to be at the top of their field. It moves beyond hands-on installation to cover project management, client relations, accurate estimation, and the pedagogical skills needed to train others effectively.
            </p>

            <div className="space-y-6">
              {modules.map((module, idx) => (
                <div key={idx} className="flex items-center justify-between bg-neutral-50 p-6 md:p-8 rounded-sm border border-neutral-100 hover:border-oppolia-accent/50 transition-all duration-300 group">
                  <div className="flex items-center">
                    <span className="material-symbols-outlined text-3xl text-neutral-300 mr-6 group-hover:text-oppolia-accent transition-colors">
                      {idx === 0 ? 'architecture' : idx === 1 ? 'engineering' : idx === 2 ? 'groups' : idx === 3 ? 'calculate' : idx === 4 ? 'business_center' : 'school'}
                    </span>
                    <h3 className="text-xl font-serif text-neutral-900">{module}</h3>
                  </div>
                  <span className="material-symbols-outlined text-neutral-300 group-hover:text-oppolia-accent group-hover:translate-x-2 transition-all">
                    arrow_forward
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div className="bg-white border border-neutral-200 p-8 shadow-sm">
              <h3 className="text-xl font-serif mb-6 text-neutral-900">Programme Overview</h3>
              <ul className="space-y-4 text-neutral-600 font-light text-sm">
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Duration</span>
                  <span className="font-medium text-neutral-900">16 Weeks</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Prerequisite</span>
                  <span className="font-medium text-neutral-900 text-right max-w-[150px]">Tier 2 & Interview</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Format</span>
                  <span className="font-medium text-neutral-900">Workshop & Field</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Next Intake</span>
                  <span className="font-medium text-neutral-900">January 2027</span>
                </li>
              </ul>
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="w-full mt-8 bg-black text-white hover:bg-oppolia-accent">
                  Start Application
                </Button>
              </Link>
            </div>

            <div className="bg-oppolia-accent text-white p-8 text-center">
              <span className="material-symbols-outlined text-4xl mb-4 block">star</span>
              <h3 className="text-lg font-serif mb-2">Master Certification</h3>
              <p className="text-white/80 font-light text-sm">
                The highest level of certification. Graduates are recognized as elite industry professionals, capable of leading major projects or running authorized training centers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progression Navigation */}
      <section className="border-t border-neutral-100 bg-neutral-50 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
           <Link href="/academy/professional" className="flex flex-col items-start p-8 bg-white border border-neutral-100 hover:border-oppolia-accent/30 transition-colors group">
              <span className="text-xs uppercase tracking-widest text-neutral-400 mb-2 group-hover:text-oppolia-accent transition-colors">Previous Tier</span>
              <span className="text-xl font-serif text-neutral-900 flex items-center">
                 <span className="material-symbols-outlined mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all">arrow_left_alt</span>
                 Professional Installer
              </span>
           </Link>
           <Link href="/academy/modules" className="flex flex-col items-end p-8 bg-white border border-neutral-100 hover:border-oppolia-accent/30 transition-colors group text-right">
              <span className="text-xs uppercase tracking-widest text-neutral-400 mb-2 group-hover:text-oppolia-accent transition-colors">Explore All</span>
              <span className="text-xl font-serif text-neutral-900 flex items-center">
                 Course Modules Explorer
                 <span className="material-symbols-outlined ml-2 opacity-0 -mr-6 group-hover:opacity-100 group-hover:mr-0 transition-all">arrow_right_alt</span>
              </span>
           </Link>
        </div>
      </section>
    </div>
  );
}
