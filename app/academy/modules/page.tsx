"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";

type Module = {
  id: string;
  title: string;
  description: string;
};

type Tier = {
  id: string;
  name: string;
  level: string;
  modules: Module[];
};

const tiers: Tier[] = [
  {
    id: "foundation",
    name: "Foundation Installer",
    level: "Tier 1",
    modules: [
      { id: "1", title: "Trade Safety", description: "Essential occupational health and safety standards for the installation site." },
      { id: "2", title: "Tools and Equipment", description: "Identification, safe handling, and maintenance of professional installation tools." },
      { id: "3", title: "Reading Technical Drawings", description: "Interpreting floor plans, elevations, and detailed cabinetry schematics." },
      { id: "4", title: "Site Preparation", description: "Checking levels, plumbing, and electrical points before installation begins." },
      { id: "5", title: "Kitchen Cabinet Installation", description: "Assembly and fixing of standard base and wall kitchen units." },
      { id: "6", title: "Wall Cabinet Installation", description: "Secure mounting techniques for overhead cabinetry." },
      { id: "7", title: "Doors and Hardware", description: "Hinge adjustment, handle fitting, and aligning cabinet doors perfectly." },
      { id: "8", title: "Worktops and Countertops", description: "Preparation and basic fitting of various countertop materials." },
      { id: "9", title: "Practical Kitchen Installation Lab", description: "Hands-on assessment involving a complete standard kitchen setup." },
    ]
  },
  {
    id: "professional",
    name: "Professional Installer",
    level: "Tier 2",
    modules: [
      { id: "10", title: "Wardrobe Installation", description: "Techniques for sliding and hinged luxury wardrobe systems." },
      { id: "11", title: "Bathroom Vanity Installation", description: "Handling moisture-resistant materials and plumbing integration." },
      { id: "12", title: "Wall Panels and Decorative Cabinetry", description: "Installing seamless wall cladding and decorative features." },
      { id: "13", title: "Shoe Racks", description: "Custom organizational storage solutions." },
      { id: "14", title: "TV Units", description: "Media center installations with cable management." },
      { id: "15", title: "Study Units", description: "Home office and study desk integrations." },
      { id: "16", title: "Utility Cabinetry", description: "Laundry room and utility space solutions." },
      { id: "17", title: "Imported vs Local Cabinet Systems", description: "Understanding the nuances of different manufacturing origins." },
      { id: "18", title: "Quality Control and Handover", description: "Final snagging, cleaning, and professional client handover." },
    ]
  },
  {
    id: "master",
    name: "Master Installer & Trainer",
    level: "Tier 3",
    modules: [
      { id: "19", title: "Advanced Installations", description: "Handling complex geometries, hidden doors, and motorized systems." },
      { id: "20", title: "Site Leadership", description: "Managing multiple installation teams and coordinating with other contractors." },
      { id: "21", title: "Team Supervision", description: "Conflict resolution, motivation, and ensuring team safety and efficiency." },
      { id: "22", title: "Estimation and Quoting", description: "Accurately pricing installation jobs and material requirements." },
      { id: "23", title: "Business Skills", description: "Basics of running an independent cabinetry installation business." },
      { id: "24", title: "Training and Mentorship", description: "Techniques for teaching and mentoring junior installers on site." },
    ]
  }
];

export default function CourseModulesPage() {
  const [activeTier, setActiveTier] = useState<string>("foundation");

  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Header Section */}
      <section className="bg-neutral-50 py-20 border-b border-neutral-100 text-center">
        <div className="container mx-auto px-6">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Curriculum Overview</span>
          <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">
            Course Modules Explorer
          </h1>
          <div className="w-16 h-[1px] bg-neutral-200 mx-auto mb-6" />
          <p className="text-neutral-600 font-light max-w-2xl mx-auto">
            Explore the comprehensive curriculum across our three certification tiers. Each module is designed to build critical practical and theoretical skills.
          </p>
        </div>
      </section>

      {/* Explorer Section */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-1/3">
            <div className="sticky top-[140px]">
              <h2 className="text-sm uppercase tracking-widest text-neutral-400 mb-8 font-medium">Select Certification Tier</h2>
              <div className="space-y-4">
                {tiers.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setActiveTier(tier.id)}
                    className={`w-full text-left p-6 flex flex-col border transition-all duration-300 ${
                      activeTier === tier.id 
                        ? 'border-oppolia-accent bg-oppolia-accent/5 shadow-sm' 
                        : 'border-neutral-100 hover:border-neutral-300 bg-white'
                    }`}
                  >
                    <span className={`text-xs uppercase tracking-widest font-medium mb-2 ${activeTier === tier.id ? 'text-oppolia-accent' : 'text-neutral-400'}`}>
                      {tier.level}
                    </span>
                    <span className={`text-xl font-serif ${activeTier === tier.id ? 'text-oppolia-primary' : 'text-neutral-600'}`}>
                      {tier.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Module List */}
          <div className="lg:w-2/3">
            {tiers.map((tier) => (
              <div 
                key={tier.id}
                className={`transition-opacity duration-500 ${activeTier === tier.id ? 'block opacity-100' : 'hidden opacity-0'}`}
              >
                <div className="mb-12 border-b border-neutral-100 pb-6">
                  <h2 className="text-3xl font-serif text-neutral-900 mb-4">{tier.name} Modules</h2>
                  <p className="text-neutral-500 font-light">
                    Complete all modules below to achieve the {tier.level} Certification.
                  </p>
                </div>

                <div className="space-y-6">
                  {tier.modules.map((module, idx) => (
                    <div key={module.id} className="group bg-white border border-neutral-100 p-8 hover:shadow-md transition-all duration-300 flex items-start">
                      <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-400 font-serif text-xl mr-6 shrink-0 group-hover:bg-oppolia-accent group-hover:text-white transition-colors">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-neutral-900 mb-3">{module.title}</h3>
                        <p className="text-neutral-600 font-light leading-relaxed">
                          {module.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
