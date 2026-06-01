import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certification Pathway | WTI Academy",
  description: "Explore the WTI Academy certification pathway. See the career outcomes and progression from Foundation to Master Installer.",
};

const outcomes = [
  { role: "Cabinet Installer", desc: "Expert in fitting standard kitchen and utility units." },
  { role: "Wardrobe Installer", desc: "Specialist in complex sliding and hinged storage systems." },
  { role: "Kitchen Installer", desc: "Full-scale kitchen setup including built-in appliances." },
  { role: "Bathroom Vanity Specialist", desc: "Precision fitting in moisture-prone environments." },
  { role: "Site Supervisor", desc: "Managing teams, safety, and client relations on site." },
  { role: "Installation Trainer", desc: "Mentoring junior staff and running training programs." },
  { role: "Project Estimator", desc: "Calculating material needs, labor, and final job quotes." },
  { role: "Cabinetry Business Owner", desc: "Running an independent, certified installation company." },
];

export default function CertificationPathwayPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Header Section */}
      <section className="bg-neutral-900 text-white py-24 text-center border-b border-neutral-800 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-oppolia-accent via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Your Future</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            Certification Pathway
          </h1>
          <div className="w-16 h-[1px] bg-neutral-600 mx-auto mb-8" />
          <p className="text-xl font-light text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            A clear, structured journey from novice to industry leader. Discover how each tier builds your expertise, earning potential, and career opportunities.
          </p>
        </div>
      </section>

      {/* Visual Progression Timeline */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto relative">
          
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-[2px] bg-neutral-100 -translate-x-1/2 z-0" />

          {/* Tier 1 */}
          <div className="relative z-10 flex flex-col md:flex-row items-center mb-24 group">
            <div className="md:w-1/2 md:pr-16 text-center md:text-right mb-8 md:mb-0">
              <span className="text-oppolia-accent font-medium tracking-widest uppercase text-sm mb-2 block">Tier 1</span>
              <h3 className="text-3xl font-serif text-neutral-900 mb-4">Foundation Installer</h3>
              <p className="text-neutral-600 font-light leading-relaxed mb-4">
                Enter the industry with a solid grasp of tool safety, technical drawing interpretation, and standard kitchen installations.
              </p>
              <div className="text-sm text-neutral-400">8 Weeks | Standard Level</div>
            </div>
            <div className="hidden md:flex absolute left-[50%] w-12 h-12 bg-white border-4 border-neutral-100 rounded-full -translate-x-1/2 items-center justify-center text-neutral-400 font-serif shadow-sm group-hover:border-oppolia-accent group-hover:text-oppolia-accent transition-colors">
              1
            </div>
            <div className="md:w-1/2 md:pl-16">
              <div className="bg-neutral-50 p-8 rounded-sm border border-neutral-100">
                <h4 className="text-sm uppercase tracking-widest font-medium mb-4 text-neutral-900">Core Outcomes</h4>
                <ul className="space-y-3 text-neutral-600 font-light text-sm">
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Safe Tool Handling</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Plan Reading</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Basic Kitchen Assembly</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tier 2 */}
          <div className="relative z-10 flex flex-col md:flex-row-reverse items-center mb-24 group">
            <div className="md:w-1/2 md:pl-16 text-center md:text-left mb-8 md:mb-0">
              <span className="text-oppolia-accent font-medium tracking-widest uppercase text-sm mb-2 block">Tier 2</span>
              <h3 className="text-3xl font-serif text-neutral-900 mb-4">Professional Installer</h3>
              <p className="text-neutral-600 font-light leading-relaxed mb-4">
                Expand your repertoire to complex wardrobes, vanities, and decorative paneling. Learn to handle premium imported systems.
              </p>
              <div className="text-sm text-neutral-400">12 Weeks | Intermediate Level</div>
            </div>
            <div className="hidden md:flex absolute left-[50%] w-12 h-12 bg-white border-4 border-neutral-100 rounded-full -translate-x-1/2 items-center justify-center text-neutral-400 font-serif shadow-sm group-hover:border-oppolia-accent group-hover:text-oppolia-accent transition-colors">
              2
            </div>
            <div className="md:w-1/2 md:pr-16">
              <div className="bg-neutral-900 text-white p-8 rounded-sm shadow-xl">
                <h4 className="text-sm uppercase tracking-widest font-medium mb-4 text-white">Core Outcomes</h4>
                <ul className="space-y-3 text-neutral-300 font-light text-sm">
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Whole-House Joinery</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Quality Control</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-oppolia-accent mr-3 text-sm">check</span> Client Handover</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tier 3 */}
          <div className="relative z-10 flex flex-col md:flex-row items-center group">
            <div className="md:w-1/2 md:pr-16 text-center md:text-right mb-8 md:mb-0">
              <span className="text-oppolia-accent font-medium tracking-widest uppercase text-sm mb-2 block">Tier 3</span>
              <h3 className="text-3xl font-serif text-neutral-900 mb-4">Master Installer & Trainer</h3>
              <p className="text-neutral-600 font-light leading-relaxed mb-4">
                Attain the highest level of mastery. Focus on site leadership, business management, and the pedagogy to train the next generation.
              </p>
              <div className="text-sm text-neutral-400">16 Weeks | Advanced Level</div>
            </div>
            <div className="hidden md:flex absolute left-[50%] w-12 h-12 bg-white border-4 border-neutral-100 rounded-full -translate-x-1/2 items-center justify-center text-neutral-400 font-serif shadow-sm group-hover:border-oppolia-accent group-hover:text-oppolia-accent transition-colors">
              3
            </div>
            <div className="md:w-1/2 md:pl-16">
              <div className="bg-oppolia-accent p-8 rounded-sm text-white shadow-xl">
                <h4 className="text-sm uppercase tracking-widest font-medium mb-4">Core Outcomes</h4>
                <ul className="space-y-3 text-white/90 font-light text-sm">
                  <li className="flex items-center"><span className="material-symbols-outlined text-white mr-3 text-sm">check</span> Project Leadership</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-white mr-3 text-sm">check</span> Accurate Estimation</li>
                  <li className="flex items-center"><span className="material-symbols-outlined text-white mr-3 text-sm">check</span> Mentorship & Training</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Career Outcomes Section */}
      <section className="bg-neutral-50 py-24 border-t border-neutral-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Career Opportunities</h2>
            <p className="text-neutral-600 font-light max-w-2xl mx-auto">
              Our graduates are highly sought after by premium residential developers, luxury interior designers, and commercial contractors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((item, idx) => (
              <div key={idx} className="bg-white p-8 border border-neutral-100 hover:border-oppolia-accent/30 transition-all hover:shadow-lg group">
                <div className="w-10 h-10 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-400 mb-6 group-hover:bg-oppolia-accent group-hover:text-white transition-colors">
                   <span className="material-symbols-outlined text-xl">work</span>
                </div>
                <h3 className="text-lg font-serif text-neutral-900 mb-3">{item.role}</h3>
                <p className="text-neutral-500 font-light text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-serif mb-8 text-neutral-900">Begin Your Journey Today</h2>
          <p className="text-neutral-600 mb-10 font-light text-lg">
            Join the ranks of certified professionals shaping the future of interior installations in East Africa.
          </p>
          <Link href="/academy/admissions" passHref legacyBehavior>
            <Button className="bg-black text-white px-12 h-16 uppercase tracking-widest text-sm hover:bg-oppolia-accent shadow-xl">
              Apply For Admission
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
