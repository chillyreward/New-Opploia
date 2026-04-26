import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "navbar" | "brand";
  className?: string;
}

export function Logo({ variant = "navbar", className }: LogoProps) {
  const isBrand = variant === "brand";
  
  return (
    <div className={cn(
      "flex flex-col items-center justify-center select-none",
      isBrand ? "bg-[#1A2340] px-12 py-8 min-w-[320px] aspect-[2/1]" : "bg-transparent",
      className
    )}>
      <div className="flex flex-col items-center justify-center">
        <span className={cn(
          "font-serif text-4xl md:text-5xl font-bold tracking-[0.1em] leading-none mb-2",
          "text-white"
        )}>
          OPPÔLIA
        </span>
        <span className={cn(
          "font-serif text-[10px] md:text-[12px] font-medium tracking-[0.6em] leading-none",
          isBrand ? "text-[#BFA046]" : "text-white"
        )}>
          WOODWORTHS
        </span>
      </div>
    </div>
  );
}
