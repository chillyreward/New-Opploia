import { homepageData } from "@/lib/data/homepage";

export function VisualBreakSection() {
  const { visualBreak } = homepageData;

  return (
    <section className="relative mx-auto my-section-gap h-[520px] w-[calc(100%-2rem)] max-w-container-max overflow-hidden rounded-3xl md:w-[calc(100%-4rem)]">
      <img
        src={visualBreak.image}
        alt="Visual Break Image"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-oppolia-primary/20 to-transparent"></div>
      <div className="absolute bottom-10 left-0 w-full z-10 px-8 md:px-14">
        <h2 className="font-headline-md text-headline-md text-white">
          {visualBreak.title}
        </h2>
      </div>
    </section>
  );
}
