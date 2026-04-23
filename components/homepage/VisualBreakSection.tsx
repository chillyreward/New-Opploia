import { homepageData } from "@/lib/data/homepage";

export function VisualBreakSection() {
  const { visualBreak } = homepageData;

  return (
    <section className="relative w-full h-[614px] min-h-[500px] my-section-gap overflow-hidden">
      <img
        src={visualBreak.image}
        alt="Visual Break Image"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-oppolia-primary/20 to-transparent"></div>
      <div className="absolute bottom-16 left-8 md:left-16 max-w-container-max mx-auto w-full z-10 px-8 md:px-16">
        <h2 className="font-headline-md text-headline-md text-white">
          {visualBreak.title}
        </h2>
      </div>
    </section>
  );
}
