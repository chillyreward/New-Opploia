import React from "react";
import { Metadata } from "next";
import { ContactCard } from "@/components/academy/ContactCard";

export const metadata: Metadata = {
  title: "Contact & Applications | WTI Academy",
  description: "Get in touch with the WTI Academy admissions and partnership teams.",
};

export default function AcademyContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-[104px]">
      {/* Header Section */}
      <section className="bg-white py-24 text-center border-b border-neutral-100">
        <div className="container mx-auto px-6">
          <span className="text-sm tracking-[0.3em] uppercase mb-4 block text-oppolia-accent font-medium">Get in Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 text-neutral-900 leading-tight">
            Contact Us
          </h1>
          <div className="w-16 h-[1px] bg-neutral-200 mx-auto mb-8" />
          <p className="text-xl font-light text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Whether you are a prospective student or an industry partner, our team is ready to assist you.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-serif text-neutral-900 mb-8">Department Contacts</h2>
            
            <div className="space-y-12 mb-16">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-oppolia-accent font-medium mb-4">Admissions Office</h3>
                <div className="space-y-3 text-neutral-600 font-light">
                  <p className="flex items-center"><span className="material-symbols-outlined mr-3 text-neutral-400">mail</span> admissions@woodworths.co.ke</p>
                  <p className="flex items-center"><span className="material-symbols-outlined mr-3 text-neutral-400">call</span> +254 700 000 111</p>
                  <p className="flex items-start"><span className="material-symbols-outlined mr-3 text-neutral-400 mt-1">location_on</span> Woodworths Kenya HQ<br/>Nairobi, Kenya</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-oppolia-accent font-medium mb-4">Partnerships & Placements</h3>
                <div className="space-y-3 text-neutral-600 font-light">
                  <p className="flex items-center"><span className="material-symbols-outlined mr-3 text-neutral-400">mail</span> partners@woodworths.co.ke</p>
                  <p className="flex items-center"><span className="material-symbols-outlined mr-3 text-neutral-400">call</span> +254 700 000 222</p>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-serif text-neutral-900 mb-8">Key Personnel</h2>
            <ContactCard 
              name="Cyrus Bwire"
              role="Partnership Lead"
              phone="+254 724 523 064"
              email="bwire@oppoliakenya.co.ke"
            />
          </div>

          {/* Map/Location placeholder */}
          <div className="bg-neutral-200 min-h-[500px] flex items-center justify-center relative overflow-hidden group">
             {/* Map Placeholder Image */}
             <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/0 transition-colors z-10 pointer-events-none" />
             <div className="absolute inset-0 flex items-center justify-center">
                 <div className="text-center">
                    <span className="material-symbols-outlined text-5xl text-neutral-400 mb-4">map</span>
                    <p className="text-neutral-500 font-medium uppercase tracking-widest text-sm">Interactive Map Unavailable</p>
                 </div>
             </div>
          </div>

        </div>
      </section>
    </div>
  );
}
