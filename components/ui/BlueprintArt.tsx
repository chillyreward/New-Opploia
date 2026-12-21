import { useId } from "react";

type Variant = "elevation" | "plan" | "wardrobe";

/**
 * Generated drafting-table artwork (no photos, no people): fine gold linework on navy.
 * Decorative only, so it is hidden from assistive tech.
 */
export function BlueprintArt({ variant = "elevation", className = "" }: { variant?: Variant; className?: string }) {
  const id = useId().replace(/:/g, "");
  const line = "#BFA046";
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <pattern id={`g${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={line} strokeOpacity="0.12" strokeWidth="0.6" />
        </pattern>
        <pattern id={`G${id}`} width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M100 0H0V100" fill="none" stroke={line} strokeOpacity="0.22" strokeWidth="0.8" />
        </pattern>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1F3A" stopOpacity="0" />
          <stop offset="1" stopColor="#0B1F3A" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="#0B1F3A" />
      <rect width="400" height="225" fill={`url(#g${id})`} />
      <rect width="400" height="225" fill={`url(#G${id})`} />
      <g fill="none" stroke={line} strokeWidth="1.2" strokeLinecap="square">
        {variant === "elevation" && (
          <>
            {/* wall cabinets */}
            <path d="M40 40H360V100H40Z" strokeOpacity="0.9" />
            {[40, 120, 200, 280, 360].map((x) => (
              <path key={x} d={`M${x} 40V100`} />
            ))}
            <path d="M120 40 L160 70 L120 100 M280 40 L240 70 L280 100" strokeOpacity="0.45" strokeDasharray="4 3" />
            {/* base cabinets and worktop */}
            <path d="M40 132H360M40 138H360V196H40Z" strokeOpacity="0.9" />
            {[40, 100, 160, 220, 280, 360].map((x) => (
              <path key={x} d={`M${x} 138V196`} />
            ))}
            <path d="M100 150H160M220 150H280" strokeOpacity="0.55" />
            {/* dimension line */}
            <path d="M40 22H360M40 17V27M360 17V27" strokeOpacity="0.7" />
            <path d="M376 40V196M371 40H381M371 196H381" strokeOpacity="0.7" />
          </>
        )}
        {variant === "plan" && (
          <>
            {/* outer walls (double line) */}
            <path d="M50 30H350V195H50Z" strokeWidth="2.4" strokeOpacity="0.95" />
            <path d="M58 38H342V187H58Z" strokeOpacity="0.5" />
            {/* partition */}
            <path d="M210 30V120M218 38V112M210 120H350M210 128H342" strokeOpacity="0.8" />
            {/* door swing */}
            <path d="M130 195V150A45 45 0 0 1 175 195" strokeOpacity="0.7" />
            <path d="M130 150H125V195" strokeOpacity="0.7" />
            {/* window */}
            <path d="M250 30V32M290 30V32M250 31H290M250 36H290" strokeOpacity="0.9" />
            {/* worktop L */}
            <path d="M58 38H120V50H70V110H58Z" strokeOpacity="0.8" />
            <circle cx="95" cy="44" r="5" strokeOpacity="0.6" />
            <path d="M18 195H50M18 30H50M24 30V195" strokeOpacity="0.6" />
          </>
        )}
        {variant === "wardrobe" && (
          <>
            <path d="M60 25H340V200H60Z" strokeOpacity="0.9" />
            {[153, 247].map((x) => (
              <path key={x} d={`M${x} 25V200`} />
            ))}
            <path d="M60 80H153M60 120H153M60 160H153" strokeOpacity="0.5" />
            <path d="M153 60H247M168 60V200M232 60V200" strokeOpacity="0.5" strokeDasharray="3 3" />
            <path d="M247 100H340M247 140H340M247 180H340" strokeOpacity="0.5" />
            <path d="M147 110V130M159 110V130M241 110V130M253 110V130" strokeOpacity="0.9" strokeWidth="2" />
            <path d="M60 14H340M60 9V19M340 9V19" strokeOpacity="0.7" />
          </>
        )}
      </g>
      <rect width="400" height="225" fill={`url(#f${id})`} />
    </svg>
  );
}
