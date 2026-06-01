import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Foundation Installer Programme | WTI Academy",
  description: "Start your career with the Foundation Installer Programme at WTI Academy. 8-week course covering basics of cabinetry installation.",
};

const modules = [
  "Trade Safety",
  "Tools and Equipment",
  "Reading Technical Drawings",
  "Site Preparation",
  "Kitchen Cabinet Installation",
  "Wall Cabinet Installation",
  "Doors and Hardware",
  "Worktops and Countertops",
  "Practical Kitchen Installation Lab",
];

export default function FoundationInstallerPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="bg-neutral-50 py-24 border-b border-neutral-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Tier 1 Certification</span>
            <h1 className="text-4xl md:text-6xl font-serif text-neutral-900 mb-6 leading-tight">
              Foundation Installer Programme
            </h1>
            <div className="flex items-center text-neutral-500 mb-8 space-x-6 text-sm uppercase tracking-wider font-medium">
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">schedule</span> 8 Weeks</span>
              <span className="flex items-center"><span className="material-symbols-outlined mr-2">school</span> Beginner Level</span>
            </div>
            <p className="text-xl font-light text-neutral-600 leading-relaxed mb-10">
              The essential starting point for a career in professional cabinetry installation. Learn the core fundamentals, safety standards, and basic installation techniques required for high-end European cabinetry.
            </p>
            <div className="flex gap-4">
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="bg-oppolia-accent text-white px-8 h-12">Apply Now</Button>
              </Link>
              <Link href="/academy/modules" passHref legacyBehavior>
                <Button variant="outline" className="px-8 h-12">View All Modules</Button>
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
              This intensive 8-week programme combines theoretical knowledge with rigorous practical workshop experience. You will build a strong foundation in tool handling, site preparation, and the assembly and installation of standard kitchen units.
            </p>

            <div className="space-y-6">
              {modules.map((module, idx) => (
                <div key={idx} className="flex items-start bg-neutral-50 p-6 rounded-sm border border-neutral-100 hover:border-oppolia-accent/30 transition-colors">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-oppolia-accent font-serif text-xl shadow-sm mr-6 shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-neutral-900 mb-2">{module}</h3>
                    <p className="text-neutral-500 font-light text-sm">
                      Comprehensive practical and theoretical coverage of {module.toLowerCase()} standards and practices.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div className="bg-neutral-900 text-white p-8 shadow-xl">
              <h3 className="text-xl font-serif mb-6">Programme Overview</h3>
              <ul className="space-y-4 text-neutral-300 font-light text-sm">
                <li className="flex justify-between border-b border-neutral-800 pb-2">
                  <span>Duration</span>
                  <span className="font-medium text-white">8 Weeks</span>
                </li>
                <li className="flex justify-between border-b border-neutral-800 pb-2">
                  <span>Format</span>
                  <span className="font-medium text-white">Full-time Workshop</span>
                </li>
                <li className="flex justify-between border-b border-neutral-800 pb-2">
                  <span>Next Intake</span>
                  <span className="font-medium text-white">September 2026</span>
                </li>
                <li className="flex justify-between border-b border-neutral-800 pb-2">
                  <span>Language</span>
                  <span className="font-medium text-white">English / Swahili</span>
                </li>
              </ul>
              <Link href="/academy/admissions" passHref legacyBehavior>
                <Button className="w-full mt-8 bg-oppolia-accent text-white hover:bg-white hover:text-neutral-900">
                  Start Application
                </Button>
              </Link>
            </div>

            <div className="bg-neutral-50 p-8 border border-neutral-200 text-center">
              <span className="material-symbols-outlined text-4xl text-oppolia-accent mb-4 block">workspace_premium</span>
              <h3 className="text-lg font-serif mb-2">Certification</h3>
              <p className="text-neutral-600 font-light text-sm">
                Upon successful completion, students receive the Tier 1 Foundation Installer Certificate, recognized by Woodworths Kenya and Tangaza University College.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Progression CTA */}
      <section className="bg-neutral-100 py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-serif mb-4">Next Step in Your Career</h2>
          <p className="text-neutral-600 font-light mb-8 max-w-2xl mx-auto">
            Graduates of the Foundation programme are eligible to advance to the Professional Installer certification.
          </p>
          <Link href="/academy/professional" passHref legacyBehavior>
            <Button variant="outline" className="border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white">
              Explore Professional Tier <span className="material-symbols-outlined ml-2 text-lg">arrow_right_alt</span>
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
