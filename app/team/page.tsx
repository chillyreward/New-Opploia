import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const images = [
  "https://www.oppoliahome.com/wp-content/uploads/2025/02/team-2.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/02/Marco-Bortolin.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2025/02/Headquarter-design-team.webp",
  "https://www.oppoliahome.com/wp-content/uploads/2022/05/team-Professional-design-tool.webp"
];

const teamMembers = [
  {
    name: "Marco Bortolin",
    role: "Chief Design Consultant",
    image: images[1],
    description: "Oppolia collaborates with Italian designers to enhance global competitiveness and bring European flair to African homes."
  },
  {
    name: "Cyrus Bwire",
    role: "Partnership Lead (Nairobi)",
    image: images[0],
    description: "Leading our strategic partnerships and sales teams serving retail, commercial, and franchise clients across East Africa from our Karen, Nairobi office."
  },
  {
    name: "Headquarters Support",
    role: "Global Design & Engineering",
    image: images[2],
    description: "Our dedicated backend engineering team ensuring structural integrity and precise manufacturing."
  }
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white pt-[104px]">
      {/* Hero Section */}
      <section className="py-24 bg-neutral-50 border-b border-neutral-100">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-serif font-light mb-6 tracking-wide text-neutral-900">
            Meet the Oppolia Woodworths Team
          </h1>
          <div className="w-24 h-[1px] bg-oppolia-accent mx-auto mb-6" />
          <p className="text-lg text-neutral-600 font-light leading-relaxed">
            A dedicated team of designers, engineers, and project managers committed to transforming your spaces with precision and luxury.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="group flex flex-col items-center text-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden mb-8 border-4 border-neutral-50 shadow-sm">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-serif text-neutral-900 mb-2">{member.name}</h3>
              <p className="text-xs uppercase tracking-widest text-oppolia-accent font-medium mb-4">
                {member.role}
              </p>
              <p className="text-neutral-500 font-light text-sm max-w-xs leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools & Technology Section */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-video rounded-sm overflow-hidden shadow-2xl">
            <Image
              src={images[3]}
              alt="Professional Design Tools"
              fill
              className="object-cover"
            />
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
