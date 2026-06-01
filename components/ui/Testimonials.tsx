"use client";

import React from "react";

const testimonials = [
  {
    quote: "The precision of the kitchen installation was beyond my expectations. Oppolia transformed our Rongai home into a modern masterpiece.",
    author: "Grace M.",
    location: "Rongai, Nairobi",
    role: "Homeowner"
  },
  {
    quote: "Architectural bedroom-wardrobes that finally fit our lifestyle. The team in Nairobi handled everything from design to final fitting with extreme professionalism.",
    author: "David O.",
    location: "Langata, Nairobi",
    role: "Real Estate Developer"
  },
  {
    quote: "Premium materials and a very reliable team. Their custom whole-house solution is the best I've seen in Kenya.",
    author: "Sarah W.",
    location: "Westlands, Nairobi",
    role: "Interior Designer"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-neutral-50 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-oppolia-accent font-bold mb-6 block">
            Client Experiences
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-oppolia-primary">
            Trusted by Kenya&apos;s <br/>
            Most Discerning Homeowners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, idx) => (
            <div key={idx} className="flex flex-col h-full bg-white p-10 shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral-100">
              <div className="text-oppolia-accent mb-8">
                <svg className="w-8 h-8 opacity-20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V5C14.017 3.89543 14.9124 3 16.017 3H21.017C22.1216 3 23.017 3.89543 23.017 5V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56932 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56932 8 6.017 8H2.017C1.46472 8 1.017 7.55228 1.017 7V5C1.017 3.89543 1.91243 3 3.017 3H8.017C9.12157 3 10.017 3.89543 10.017 5V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z" />
                </svg>
              </div>
              <p className="text-black/60 font-light italic leading-relaxed mb-10 flex-grow">
                &quot;{t.quote}&quot;
              </p>
              <div className="pt-6 border-t border-neutral-100">
                <p className="font-serif text-lg text-oppolia-primary">{t.author}</p>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold mt-1">
                  {t.role} • {t.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
