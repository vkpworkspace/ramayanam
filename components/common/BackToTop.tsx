"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  label: string;
}

export function BackToTop({ label }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#FFFDF7] border border-[#B18A45]/70 text-[#382719] shadow-lg hover:bg-[#E9DDC8] hover:border-[#702E32] transition-colors min-h-[44px] min-w-[44px]"
    >
      <ArrowUp className="w-4 h-4 text-[#702E32]" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-medium">{label}</span>
    </button>
  );
}
