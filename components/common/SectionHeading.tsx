import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OrnamentalDivider } from "@/components/common/OrnamentalDivider";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  description?: string;
  align?: "center" | "left";
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  actionLabel,
  actionHref,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 md:mb-12",
        isCentered
          ? "text-center max-w-3xl mx-auto"
          : "flex flex-col md:flex-row md:items-end justify-between gap-4",
        className,
      )}
    >
      <div className={cn(isCentered ? "space-y-3" : "space-y-2 max-w-2xl")}>
        <p className="font-en-heading text-xs sm:text-sm uppercase tracking-[0.2em] text-[#8F6D30] font-medium">
          {subtitle}
        </p>
        <h2 className="heading-section-ml font-bold text-[#382719] tracking-tight">
          {title}
        </h2>
        {isCentered && <OrnamentalDivider className="pt-1 pb-0" />}
        {description && (
          <p className="text-sm sm:text-base text-[#776653] leading-relaxed pt-1">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={cn(
            "inline-flex items-center gap-2 text-sm font-medium text-[#702E32] hover:text-[#5A2327] transition-colors group whitespace-nowrap",
            isCentered ? "mt-4 justify-center" : "",
          )}
        >
          <span>{actionLabel}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
