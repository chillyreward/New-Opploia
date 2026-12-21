import Link from "next/link";

// Real stages of an Oppolia order. Copy is deliberately plain; no invented numbers or clients.
const steps = [
  { t: "Talk to us", d: "Message on WhatsApp or book a consultation. Tell us the room and what you have in mind." },
  { t: "Site visit and measure", d: "A designer measures your space so every cabinet is cut to fit, not to a standard size." },
  { t: "Design and approval", d: "You see layouts and finishes, then approve before anything is made." },
  { t: "Made and quality checked", d: "Production and a quality check before shipment." },
  { t: "Fitted at home", d: "Installation by the team, with after-sales support." },
];

export function ProjectProcess() {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl md:text-5xl text-oppolia-primary">From first message to fitted kitchen</h2>
          <p className="mt-5 text-neutral-600 leading-relaxed">
            Visit the Karen, Nairobi showroom or start from your phone. Either way, a designer comes to measure your home.
          </p>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-2xl bg-white p-6 border border-neutral-200">
              <span className="font-serif text-2xl text-oppolia-accent">{i + 1}</span>
              <h3 className="mt-4 font-serif text-lg text-oppolia-primary">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="https://wa.me/254724523064?text=Hello%2C%20I'd%20like%20to%20book%20a%20design%20consultation."
            className="inline-flex min-h-[44px] items-center rounded-full bg-oppolia-primary px-8 text-sm font-medium text-white hover:bg-oppolia-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oppolia-accent"
          >
            Chat on WhatsApp
          </a>
          <Link
            href="/contact/request-consultation"
            className="inline-flex min-h-[44px] items-center rounded-full border border-oppolia-primary/30 px-8 text-sm font-medium text-oppolia-primary hover:border-oppolia-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oppolia-accent"
          >
            Request a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
