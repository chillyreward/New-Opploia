"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const CATALOGUE_CATEGORIES = [
  { title: "Kitchen Collections", description: "Bespoke cabinetry, islands, and full kitchen systems crafted for modern Kenyan homes.", image: "/images/catalogue/kitchen.png", pages: "48 Pages", tag: "Most Requested" },
  { title: "Wardrobe & Bedroom", description: "Floor-to-ceiling storage systems, walk-in bedroom-wardrobes, and custom bedroom furniture.", image: "/images/catalogue/bedroom-wardrobes.png", pages: "36 Pages", tag: "New Edition" },
  { title: "Bathroom Vanities", description: "Spa-inspired vanities, floating cabinets, and complete bathroom furniture solutions.", image: "/images/catalogue/bathroom.png", pages: "28 Pages", tag: null },
  { title: "Doors & Windows", description: "Solid wood doors, pivot entries, and custom frames with premium hardware finishes.", image: "/images/catalogue/doors.png", pages: "24 Pages", tag: null },
];

const STATS = [
  { value: "20+", label: "Years of Excellence" },
  { value: "500+", label: "Projects Completed" },
  { value: "6", label: "Product Categories" },
  { value: "3", label: "Nairobi Showrooms" },
];

const FEATURES = [
  { icon: "auto_stories", title: "Full Product Range", desc: "Browse every kitchen, bedroom-wardrobes, bathroom, door, whole-home, and furniture collection in one guide." },
  { icon: "palette", title: "Material & Finish Guides", desc: "Detailed swatches, hardware finishes, and colour palette options for each product line." },
  { icon: "straighten", title: "Dimension Specifications", desc: "Technical drawings and dimensions to help plan your space before your consultation." },
  { icon: "verified", title: "Quality Certifications", desc: "Our manufacturing standards, sustainability credentials, and after-sales guarantees." },
];

const PROJECT_TYPES = ["New Residential Build", "Apartment / Condo", "Villa / Mansion", "Office / Commercial", "Hotel / Hospitality", "Renovation / Remodel", "Other"];

export default function FreeCataloguePage() {
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", projectType: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  }

  return (
    <div className="flex flex-col w-full">

      {/* HERO */}
      <section className="relative w-full h-[90vh] min-h-[640px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/catalogue/hero.png" alt="Oppolia Woodworths Luxury Catalogue" fill className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 md:px-16 pb-24 pt-40">
          <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#C8A96A] mb-6 font-semibold">Oppolia Woodworths — Design Catalogue 2025</span>
          <h1 className="font-serif font-light text-white text-5xl md:text-7xl leading-[1.05] tracking-[-0.02em] max-w-3xl mb-8">
            Get the Oppolia Woodworths<br />Free Catalogue
          </h1>
          <p className="font-sans text-white/80 text-lg leading-relaxed max-w-xl mb-12">
            Over 130 pages of premium kitchens, bedroom-wardrobes, bathrooms, doors, whole-house solutions, and furniture — crafted for the discerning Kenyan homeowner.
          </p>
          <div className="flex flex-wrap gap-5">
            <a href="#request-form" className="inline-flex items-center justify-center px-10 py-4 bg-[#C8A96A] text-black font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors duration-300">Request Catalogue</a>
            <Link href="/contact/business-meeting-reservations" className="inline-flex items-center justify-center px-10 py-4 border border-white/40 text-white font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:border-white hover:bg-white/10 transition-colors duration-300">Talk to a Consultant</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="w-full bg-[#0D0D0D] py-16">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center px-6">
              <span className="font-serif font-light text-[#C8A96A] text-5xl mb-2">{s.value}</span>
              <span className="font-sans text-white/40 text-[10px] uppercase tracking-[0.2em] font-semibold">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOGUE CARDS */}
      <section className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#C8A96A] mb-4 font-semibold">Inside the Catalogue</span>
            <h2 className="font-serif font-light text-[#0D0D0D] text-4xl md:text-5xl leading-tight">Browse Our Collections</h2>
          </div>
          <p className="font-sans text-gray-500 text-base leading-relaxed max-w-md">Every category is documented with full photography, material specifications, and design options tailored for Kenya.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATALOGUE_CATEGORIES.map((cat) => (
            <div key={cat.title} className="group flex flex-col bg-white border border-black/5 overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={cat.image} alt={cat.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {cat.tag && <span className="absolute top-4 left-4 bg-[#C8A96A] text-black text-[9px] font-sans uppercase tracking-[0.2em] font-bold px-3 py-1">{cat.tag}</span>}
                <span className="absolute bottom-4 right-4 font-sans text-white/70 text-[10px] uppercase tracking-widest">{cat.pages}</span>
              </div>
              <div className="p-7 flex flex-col flex-grow">
                <h3 className="font-serif font-light text-[#0D0D0D] text-xl mb-3">{cat.title}</h3>
                <p className="font-sans text-gray-500 text-sm leading-relaxed flex-grow">{cat.description}</p>
                <div className="mt-6 flex items-center gap-2 text-[#0D0D0D] group-hover:text-[#C8A96A] transition-colors duration-300">
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">Explore Section</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="w-full bg-[#F0EEE9] py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16">
          <div className="text-center mb-20">
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#C8A96A] mb-4 font-semibold">What You Receive</span>
            <h2 className="font-serif font-light text-[#0D0D0D] text-4xl md:text-5xl">More Than a Catalogue</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex flex-col">
                <div className="w-14 h-14 flex items-center justify-center border border-[#C8A96A]/30 mb-7">
                  <span className="material-symbols-outlined text-[#C8A96A] text-xl">{f.icon}</span>
                </div>
                <div className="w-10 h-px bg-[#C8A96A] mb-5" />
                <h3 className="font-serif font-light text-[#0D0D0D] text-xl mb-3">{f.title}</h3>
                <p className="font-sans text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="request-form" className="w-full max-w-[1440px] mx-auto px-8 md:px-16 py-28 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5 flex flex-col">
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#C8A96A] mb-6 font-semibold">Request Your Copy</span>
            <h2 className="font-serif font-light text-[#0D0D0D] text-4xl md:text-5xl leading-tight mb-8">Get the Catalogue Delivered to You</h2>
            <p className="font-sans text-gray-600 text-base leading-relaxed mb-14">Fill in your details and an Oppolia Woodworths specialist will send you the full digital catalogue. Printed editions are also available at our showrooms.</p>
            <div className="flex flex-col gap-9 border-t border-black/10 pt-12">
              {[
                { icon: "location_on", label: "Showroom", text: "Mombasa Road, Nairobi, Kenya\nMon – Sat: 9:00 AM – 6:00 PM" },
                { icon: "phone", label: "Phone", text: "+254 724 523 064" },
                { icon: "mail", label: "Email", text: "bwire@oppoliakenya.co.ke" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-5">
                  <div className="w-11 h-11 border border-[#C8A96A]/30 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[#C8A96A] text-lg">{item.icon}</span>
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-1 font-semibold">{item.label}</span>
                    <span className="font-sans text-[#0D0D0D] text-sm leading-relaxed whitespace-pre-line">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-28 border border-[#C8A96A]/20 bg-[#F8F6F1]">
                <div className="w-16 h-16 bg-[#C8A96A] flex items-center justify-center mb-8 shadow-lg shadow-[#C8A96A]/25">
                  <span className="material-symbols-outlined text-white text-3xl">check</span>
                </div>
                <h3 className="font-serif font-light text-[#0D0D0D] text-3xl mb-4">Request Received</h3>
                <p className="font-sans text-gray-600 text-base max-w-sm mx-auto">Thank you. An Oppolia Woodworths specialist will send your catalogue within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ fullName: "", phone: "", email: "", projectType: "", message: "" }); }} className="mt-10 font-sans text-[10px] uppercase tracking-[0.2em] text-[#C8A96A] border-b border-[#C8A96A] pb-1 hover:text-[#0D0D0D] hover:border-[#0D0D0D] transition-colors duration-300 font-semibold">Submit Another Request</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                {[
                  { id: "fullName", label: "Full Name *", type: "text", placeholder: "Your full name", required: true, cols: 1 },
                  { id: "phone", label: "Phone Number *", type: "tel", placeholder: "+254 724 523 064", required: true, cols: 1 },
                  { id: "email", label: "Email Address *", type: "email", placeholder: "you@example.com", required: true, cols: 2 },
                ].map((field) => (
                  <div key={field.id} className={`flex flex-col gap-2 ${field.cols === 2 ? "sm:col-span-2" : ""}`}>
                    <label htmlFor={field.id} className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">{field.label}</label>
                    <input id={field.id} name={field.id} type={field.type} required={field.required} value={form[field.id as keyof typeof form]} onChange={handleChange} placeholder={field.placeholder} className="border-0 border-b border-black/15 bg-[#F8F6F1] px-4 py-4 font-sans text-sm text-[#0D0D0D] placeholder:text-gray-300 focus:outline-none focus:border-b-[#C8A96A] transition-colors duration-200" />
                  </div>
                ))}
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label htmlFor="projectType" className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">Project Type</label>
                  <select id="projectType" name="projectType" value={form.projectType} onChange={handleChange} className="border-0 border-b border-black/15 bg-[#F8F6F1] px-4 py-4 font-sans text-sm text-[#0D0D0D] focus:outline-none focus:border-b-[#C8A96A] transition-colors duration-200 appearance-none cursor-pointer">
                    <option value="">Select a project type…</option>
                    {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label htmlFor="message" className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">Message / Specific Interests</label>
                  <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell us about your project, timeline, or the collections you are most interested in…" className="border-0 border-b border-black/15 bg-[#F8F6F1] px-4 py-4 font-sans text-sm text-[#0D0D0D] placeholder:text-gray-300 focus:outline-none focus:border-b-[#C8A96A] transition-colors duration-200 resize-none" />
                </div>
                <div className="sm:col-span-2 flex flex-col sm:flex-row gap-5 pt-3">
                  <button type="submit" disabled={loading} className="flex-1 inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#0D0D0D] text-white font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#C8A96A] transition-colors duration-300 disabled:opacity-50">
                    {loading ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : <><span className="material-symbols-outlined text-base">send</span>Request Catalogue</>}
                  </button>
                  <Link href="/contact/business-meeting-reservations" className="flex-1 inline-flex items-center justify-center px-10 py-4 border border-[#0D0D0D] text-[#0D0D0D] font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#0D0D0D] hover:text-white transition-colors duration-300">Talk to a Consultant</Link>
                </div>
                <p className="sm:col-span-2 font-sans text-gray-400 text-[10px] uppercase tracking-widest text-center pt-2">Your details are safe with us. We will never share your information.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full bg-[#0D0D0D] py-24">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div>
            <span className="block font-sans text-[10px] uppercase tracking-[0.3em] text-[#C8A96A] mb-4 font-semibold">Begin Your Journey</span>
            <h2 className="font-serif font-light text-white text-3xl md:text-5xl max-w-2xl leading-tight">Transform Your Space With Oppolia Woodworths</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 shrink-0">
            <Link href="/products" className="inline-flex items-center justify-center px-12 py-5 bg-white text-black font-sans text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-[#C8A96A] transition-colors duration-300">Explore Products</Link>
            <Link href="/showcase" className="inline-flex items-center justify-center px-12 py-5 border border-white/30 text-white font-sans text-[11px] uppercase tracking-[0.25em] font-bold hover:border-white hover:bg-white/10 transition-colors duration-300">View Projects</Link>
          </div>
        </div>
      </section>

    </div>
  );
}

