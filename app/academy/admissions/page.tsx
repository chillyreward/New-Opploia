"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const faqs = [
  {
    question: "Do I need prior experience in carpentry or joinery?",
    answer: "No prior experience is required for the Tier 1 Foundation Programme. However, for Tier 2 and Tier 3, you must have successfully completed the preceding tiers or demonstrate equivalent industry experience."
  },
  {
    question: "Where are the training workshops located?",
    answer: "Our primary training facility is located at the Woodworths Kenya Headquarters in Nairobi, with practical modules also taking place at the Tangaza University College TVET campus."
  },
  {
    question: "Are there any age restrictions?",
    answer: "Applicants must be at least 18 years of age at the time of enrollment. There is no upper age limit."
  },
  {
    question: "Do you offer job placement after graduation?",
    answer: "While we do not guarantee employment, our graduates are highly preferred for hiring within Oppolia Home projects, and we actively connect top performers with our network of industry partners."
  },
  {
    question: "What language is the training conducted in?",
    answer: "The primary language of instruction is English, supplemented with Swahili to ensure clear understanding during practical workshop sessions."
  }
];

export default function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-[104px]">
      {/* Header Section */}
      <section className="bg-white py-24 text-center border-b border-neutral-100">
        <div className="container mx-auto px-6">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Join the Academy</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 text-neutral-900 leading-tight">
            Admissions & Applications
          </h1>
          <div className="w-16 h-[1px] bg-neutral-200 mx-auto mb-8" />
          <p className="text-xl font-light text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Take the first step towards a rewarding career in luxury cabinetry installation. Review our requirements and apply for our upcoming intake.
          </p>
        </div>
      </section>

      {/* Information Grid */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 border border-neutral-100 shadow-sm">
            <span className="material-symbols-outlined text-3xl text-oppolia-accent mb-4 block">fact_check</span>
            <h3 className="text-xl font-serif text-neutral-900 mb-3">Entry Requirements</h3>
            <ul className="space-y-2 text-neutral-600 font-light text-sm">
              <li>• Minimum age: 18 years</li>
              <li>• Valid National ID / Passport</li>
              <li>• Basic literacy and numeracy skills</li>
              <li>• Strong work ethic and physical fitness</li>
            </ul>
          </div>
          <div className="bg-white p-8 border border-neutral-100 shadow-sm">
            <span className="material-symbols-outlined text-3xl text-oppolia-accent mb-4 block">event_available</span>
            <h3 className="text-xl font-serif text-neutral-900 mb-3">Intake Information</h3>
            <ul className="space-y-2 text-neutral-600 font-light text-sm">
              <li>• Next Intake: September 2026</li>
              <li>• Application Deadline: August 15, 2026</li>
              <li>• Class Size: Max 20 students per cohort</li>
            </ul>
          </div>
          <div className="bg-white p-8 border border-neutral-100 shadow-sm">
            <span className="material-symbols-outlined text-3xl text-oppolia-accent mb-4 block">translate</span>
            <h3 className="text-xl font-serif text-neutral-900 mb-3">Format & Language</h3>
            <ul className="space-y-2 text-neutral-600 font-light text-sm">
              <li>• Full-time practical workshop</li>
              <li>• Monday to Friday, 8:00 AM - 4:00 PM</li>
              <li>• Instruction in English & Swahili</li>
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Application Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 border border-neutral-100 shadow-xl">
              <h2 className="text-3xl font-serif text-neutral-900 mb-2">Apply Now</h2>
              <p className="text-neutral-500 font-light mb-8 text-sm">
                Fill out the form below to register your interest. Our admissions team will contact you within 48 hours.
              </p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">First Name</label>
                    <input type="text" className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors" required />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Last Name</label>
                    <input type="text" className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors" required />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Phone Number</label>
                    <input type="tel" className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors" required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Select Programme</label>
                  <div className="relative">
                    <select className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 appearance-none focus:outline-none focus:border-oppolia-accent transition-colors">
                      <option value="foundation">Tier 1: Foundation Installer</option>
                      <option value="professional">Tier 2: Professional Installer</option>
                      <option value="master">Tier 3: Master Installer & Trainer</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">expand_more</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Brief Background / Experience</label>
                  <textarea rows={4} className="w-full bg-neutral-50 border border-neutral-200 px-4 py-3 focus:outline-none focus:border-oppolia-accent transition-colors"></textarea>
                </div>

                <Button type="submit" className="w-full bg-black text-white h-14 hover:bg-oppolia-accent text-sm tracking-widest uppercase mt-4">
                  Submit Application
                </Button>
              </form>
            </div>
          </div>

          {/* FAQs */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-serif text-neutral-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-neutral-200 bg-white">
                  <button
                    className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className={`font-serif text-lg pr-4 ${openFaq === index ? 'text-oppolia-accent' : 'text-neutral-900'}`}>
                      {faq.question}
                    </span>
                    <span className={`material-symbols-outlined transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-oppolia-accent' : 'text-neutral-400'}`}>
                      expand_more
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out px-6 ${
                      openFaq === index ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-neutral-600 font-light leading-relaxed text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-neutral-900 text-white p-8 text-center">
               <h3 className="text-xl font-serif mb-4">Still have questions?</h3>
               <p className="text-neutral-400 font-light text-sm mb-6">
                 Contact our admissions team directly for personalized guidance.
               </p>
               <a href="mailto:admissions@woodworths.co.ke" className="text-oppolia-accent hover:text-white transition-colors underline font-medium">
                 admissions@woodworths.co.ke
               </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
