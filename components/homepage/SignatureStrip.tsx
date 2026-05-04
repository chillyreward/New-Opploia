import { homepageData } from "@/lib/data/homepage";
import { SafeImage } from "@/components/ui/SafeImage";

export function SignatureStrip() {
  const { signatureStrip } = homepageData;

  return (
    <section className="w-full my-section-gap">
      <div className="max-w-container-max mx-auto px-8 md:px-16 mb-16">
        <h2 className="font-headline-md text-headline-md text-oppolia-primary text-center">
          {signatureStrip.title}
        </h2>
      </div>
      <div className="w-full flex overflow-x-auto no-scrollbar snap-x snap-mandatory h-[400px]">
        {signatureStrip.images.map((img, i) => (
          <div key={i} className="w-full md:w-1/2 lg:w-1/3 flex-none snap-center">
            <SafeImage
              src={img.image}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
