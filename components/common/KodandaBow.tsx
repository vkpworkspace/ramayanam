import { cn } from "@/lib/utils";

interface KodandaBowProps {
  variant?: "desktop" | "tablet" | "mobile";
  className?: string;
}

/**
 * Signature Visual Identity — Lord Rama's Kodanda Bow
 * Graceful antique-gold bow with subtle bowstring and restrained arrow detail.
 */
export function KodandaBow({ variant = "desktop", className }: KodandaBowProps) {
  if (variant === "mobile") {
    return (
      <svg
        viewBox="0 0 180 42"
        fill="none"
        aria-hidden="true"
        className={cn("w-36 h-8 text-[#B18A45]/65", className)}
      >
        {/* Horizontal restrained decorative Kodanda motif for mobile */}
        <path
          d="M18 26C48 10 72 10 90 19C108 10 132 10 162 26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="26"
          x2="160"
          y2="26"
          stroke="#776653"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <line
          x1="90"
          y1="38"
          x2="90"
          y2="4"
          stroke="#702E32"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M86 9L90 3.5L94 9"
          stroke="#702E32"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 640"
      fill="none"
      aria-hidden="true"
      className={cn(
        variant === "tablet"
          ? "h-[360px] w-[76px] opacity-45"
          : "h-[520px] xl:h-[600px] w-[112px] xl:w-[128px] opacity-60",
        "pointer-events-none select-none",
        className,
      )}
    >
      <defs>
        <linearGradient id="kodanda-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A25B" stopOpacity="0.45" />
          <stop offset="20%" stopColor="#B18A45" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#8F6D30" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#B18A45" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#C9A25B" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Bowstring */}
      <line
        x1="46"
        y1="36"
        x2="46"
        y2="604"
        stroke="#776653"
        strokeWidth="1.15"
        strokeOpacity="0.48"
      />

      {/* Graceful Double-Curved Kodanda Stave */}
      <path
        d="M46 28C41 44 54 64 76 92C102 126 112 182 96 244C87 278 78 300 78 320C78 340 87 362 96 396C112 458 102 514 76 548C54 576 41 596 46 612"
        stroke="url(#kodanda-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Inner Ornamental Gold Filigree */}
      <path
        d="M52 40C59 60 72 82 84 106C101 140 105 190 91 244C84 274 75 298 75 320C75 342 84 366 91 396C105 450 101 500 84 534C72 558 59 580 52 600"
        stroke="#DCCDB5"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="3 5"
      />

      {/* Upper & Lower Finial Tips */}
      <circle cx="46" cy="28" r="3.5" fill="#B18A45" fillOpacity="0.75" />
      <circle cx="46" cy="612" r="3.5" fill="#B18A45" fillOpacity="0.75" />

      {/* Central Grip Wrappings */}
      <rect
        x="71"
        y="296"
        width="13"
        height="48"
        rx="6.5"
        fill="#702E32"
        fillOpacity="0.52"
        stroke="#B18A45"
        strokeWidth="1.2"
      />
      <line x1="72" y1="308" x2="83" y2="308" stroke="#F8F3E8" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="72" y1="320" x2="83" y2="320" stroke="#F8F3E8" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="72" y1="332" x2="83" y2="332" stroke="#F8F3E8" strokeOpacity="0.55" strokeWidth="1" />

      {/* Restrained Nocked Arrow Detail */}
      <line
        x1="28"
        y1="320"
        x2="128"
        y2="320"
        stroke="#702E32"
        strokeOpacity="0.62"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Arrowhead */}
      <path
        d="M119 314.5L131 320L119 325.5L122 320L119 314.5Z"
        fill="#702E32"
        fillOpacity="0.65"
      />
      {/* Fletching */}
      <path
        d="M28 320L20 315.5M28 320L20 324.5M34 320L26 315.5M34 320L26 324.5"
        stroke="#B18A45"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
