import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Installer Programme | WTI Academy",
  description: "Advance your cabinetry skills with the Professional Installer Programme at WTI Academy. 12-week course covering advanced installations and quality control.",
};

const modules = [
  "Wardrobe Installation",
  "Bathroom Vanity Installation",
  "Wall Panels and Decorative Cabinetry",
  "Shoe Racks",
  "TV Units",
  "Study Units",
  "Utility Cabinetry",
  "Imported vs Local Cabinet Systems",
  "Quality Control and Handover",
];

export default function ProfessionalInstallerPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="bg-neutral-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-oppolia-accent via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl">
            <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Tier 2 Certification</span>
            <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight text-white">
              Professional Installer Programme
            </h1>
            <div className="flex items-center text-neutral-300 mb-8 space-x-6 text-sm uppercase tracking-wider font-medium">
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">schedule</span> 12 Weeks</span>
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">verified</span> Intermediate Level</span>
            </div>
            <p className="text-xl font-light text-neutral-300 leading-relaxed mb-10">
              Elevate your craft. The Professional Installer Programme expands your expertise beyond basic kitchens into comprehensive whole-house joinery, complex decorative systems, and rigorous quality assurance.
            </p>
            <div className="flex gap-4">
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="bg-oppolia-accent text-white hover:bg-white hover:text-neutral-900 px-8 h-12">Apply Now</Button>
              </Link>
              <Link href="/academy/modules" passHref legacyBehavior>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-neutral-900 px-8 h-12">View All Modules</Button>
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
              Building upon the Tier 1 Foundation, this 12-week intensive programme covers the installation of luxury wardrobes, intricate vanities, decorative wall paneling, and bespoke utility spaces. You will also learn to differentiate and manage both imported and local systems.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {modules.map((module, idx) => (
                <div key={idx} className="flex flex-col bg-white p-6 rounded-sm border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 bg-oppolia-accent/10 rounded-full flex items-center justify-center text-oppolia-accent font-serif mb-4">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-2">{module}</h3>
                  <p className="text-neutral-500 font-light text-sm">
                    Master advanced techniques specific to {module.toLowerCase()}.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div className="bg-white border border-neutral-200 p-8 shadow-xl">
              <h3 className="text-xl font-serif mb-6 text-neutral-900">Programme Overview</h3>
              <ul className="space-y-4 text-neutral-600 font-light text-sm">
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Duration</span>
                  <span className="font-medium text-neutral-900">12 Weeks</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Prerequisite</span>
                  <span className="font-medium text-neutral-900 text-right max-w-[150px]">Tier 1 or Prior Experience</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Format</span>
                  <span className="font-medium text-neutral-900">Full-time Workshop</span>
                </li>
                <li className="flex justify-between border-b border-neutral-100 pb-2">
                  <span>Next Intake</span>
                  <span className="font-medium text-neutral-900">September 2026</span>
                </li>
              </ul>
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="w-full mt-8 bg-oppolia-accent text-white">
                  Start Application
                </Button>
              </Link>
            </div>

            <div className="bg-neutral-900 text-white p-8 text-center relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-oppolia-accent/20 rounded-full blur-xl"></div>
              <span className="material-symbols-outlined text-4xl text-oppolia-accent mb-4 block relative z-10">military_tech</span>
              <h3 className="text-lg font-serif mb-2 relative z-10">Professional Certification</h3>
              <p className="text-neutral-400 font-light text-sm relative z-10">
                Graduates receive the Tier 2 Professional Installer Certificate, verifying their ability to handle complex whole-house installations independently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progression Navigation */}
      <section className="border-t border-neutral-100 bg-neutral-50 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
           <Link href="/academy/foundation" className="flex flex-col items-start p-8 bg-white border border-neutral-100 hover:border-oppolia-accent/30 transition-colors group">
              <span className="text-xs uppercase tracking-widest text-neutral-400 mb-2 group-hover:text-oppolia-accent transition-colors">Previous Tier</span>
              <span className="text-xl font-serif text-neutral-900 flex items-center">
                 <span className="material-symbols-outlined mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all">arrow_left_alt</span>
                 Foundation Installer
              </span>
           </Link>
           <Link href="/academy/master" className="flex flex-col items-end p-8 bg-white border border-neutral-100 hover:border-oppolia-accent/30 transition-colors group text-right">
              <span className="text-xs uppercase tracking-widest text-neutral-400 mb-2 group-hover:text-oppolia-accent transition-colors">Next Tier</span>
              <span className="text-xl font-serif text-neutral-900 flex items-center">
                 Master Installer & Trainer
                 <span className="material-symbols-outlined ml-2 opacity-0 -mr-6 group-hover:opacity-100 group-hover:mr-0 transition-all">arrow_right_alt</span>
              </span>
           </Link>
        </div>
      </section>
    </div>
  );
}
