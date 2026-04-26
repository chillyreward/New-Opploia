import { homepageData } from "@/lib/data/homepage";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function AboutSection() {
  const { about } = homepageData;

  return (
    <section className="w-full bg-[#f0eee9] py-section-gap">
      <div className="max-w-container-max mx-auto px-8 md:px-16 grid grid-cols-12 gap-8 lg:gap-24 items-center">
        {/* Text Content */}
        <div className="col-span-12 lg:col-span-5 order-2 lg:order-1 flex flex-col">
          <div className="mb-12">
            <Logo variant="brand" className="scale-75 origin-left" />
          </div>
          <div className="w-16 h-px bg-oppolia-accent mb-8"></div> {/* Gold divider */}
          <h2 className="font-headline-lg text-headline-lg text-oppolia-primary mb-stack-lg">
            {about.heading}
          </h2>
          <div className="flex flex-col gap-8 mt-4">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`${
                  i === 0 ? "font-body-lg text-body-lg" : "font-body-md text-body-md"
                } text-gray-700 leading-relaxed`}
              >
                {p}
              </p>
            ))}
          </div>
          <div className="mt-16">
            <Link
              href={about.cta.href}
              className="inline-flex items-center justify-center px-8 py-4 border border-oppolia-primary text-oppolia-primary font-label-caps text-label-caps hover:bg-oppolia-primary hover:text-white transition-colors duration-300 uppercase tracking-widest"
            >
              {about.cta.text}
            </Link>
          </div>
        </div>
        {/* Image Canvas */}
        <div className="col-span-12 lg:col-span-7 order-1 lg:order-2 h-[819px] min-h-[600px] relative">
          <img
            src={about.image}
            alt="About Architectural Excellence"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
