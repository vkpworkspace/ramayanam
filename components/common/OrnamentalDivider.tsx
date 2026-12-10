import { cn } from "@/lib/utils";

interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className }: OrnamentalDividerProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3 py-2", className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B18A45]/60" />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        className="text-[#B18A45]"
      >
        <path
          d="M13 1C15.5 4.8 16 7.5 13 10C10 7.5 10.5 4.8 13 1Z"
          fill="currentColor"
          fillOpacity="0.25"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M5 10.5C8 8.5 10.5 9 13 11C15.5 9 18 8.5 21 10.5"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="13" cy="12.5" r="1.5" fill="#702E32" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B18A45]/60" />
    </div>
  );
}
