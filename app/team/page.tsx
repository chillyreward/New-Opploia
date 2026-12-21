import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BlueprintArt } from "@/components/ui/BlueprintArt";

// TODO(Lenny): replace monograms with real portraits of the Nairobi team and add the photo path in `photo`.

const teamMembers = [
  {
    name: "Cyrus Bwire",
    role: "Partnership Lead, Nairobi",
    description: "Leads partnerships and sales for retail, commercial and franchise clients across East Africa from the Karen, Nairobi office.",
    photo: null as string | null,
    art: "elevation" as const,
  },
  {
    name: "Marco Bortolin",
    role: "Chief Design Consultant",
    description: "Works with Italian designers to bring European detailing to African homes.",
    photo: null as string | null,
    art: "wardrobe" as const,
  },
  {
    name: "Headquarters Design & Engineering",
    role: "Global team",
    description: "The engineering team behind structural drawings and precise manufacturing.",
    photo: null as string | null,
    art: "plan" as const,
  },
];

function initials(name: string) {
  return name.split(" ").filter((w) => /^[A-Za-z]/.test(w) && w !== "&").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      <section className="py-20 md:py-24 bg-neutral-50 border-b border-neutral-100">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 text-neutral-900">The people behind your project</h1>
          <div className="w-20 h-px bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg text-neutral-600 font-light leading-relaxed">
            Designers, engineers and project managers who take a kitchen or wardrobe from first sketch to final fitting.
          </p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6 md:px-12">
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((m) => (
            <li key={m.name} className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <div className="relative h-36 w-full">
                <BlueprintArt variant={m.art} className="absolute inset-0 h-full w-full" />
              </div>
              <div className="relative px-8 pb-8">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} width={80} height={80} className="-mt-10 mb-5 h-20 w-20 rounded-full border-4 border-white object-cover" />
                ) : (
                  <div
                    aria-hidden="true"
                    className="-mt-10 mb-5 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-oppolia-primary text-oppolia-accent font-serif text-2xl ring-1 ring-oppolia-accent/40"
                  >
                    {initials(m.name)}
                  </div>
                )}
                <h2 className="text-xl font-serif text-neutral-900">{m.name}</h2>
                <p className="mt-1 text-sm font-medium text-oppolia-primary/80">{m.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">{m.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Tools & Technology Section */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-video rounded-sm overflow-hidden shadow-2xl">
            <BlueprintArt variant="plan" className="absolute inset-0 h-full w-full" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-6">Powered by Professional Tools</h2>
            <div className="w-16 h-[1px] bg-oppolia-accent mb-8" />
            <p className="text-neutral-300 font-light leading-relaxed mb-6 text-lg">
              Our design consultants utilize industry-leading software including AutoCAD, 3ds Max, and KD Max.
            </p>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">
              This allows us to provide highly accurate 3D renderings, immersive VR walkthroughs, and precise manufacturing blueprints for every project, ensuring what you see is exactly what you get.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif mb-6 text-neutral-900">Work With Our Team</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto mb-10 font-light">
            Ready to start your project? Connect with our design consultants and let us help you bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact/business-meeting-reservations">
              <Button className="bg-black text-white px-8 h-12 uppercase tracking-widest text-xs hover:bg-oppolia-accent w-full sm:w-auto">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
