import Link from "next/link";
import { ml } from "@/data/translations/ml";

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F3E8] px-4 py-16">
      <div className="max-w-md w-full text-center rounded-2xl bg-[#FFFDF7] border border-[#DCCDB5] p-8 space-y-4 shadow-sm">
        <p className="font-en-heading text-sm uppercase tracking-[0.2em] text-[#B18A45]">
          404
        </p>
        <h1 className="text-2xl font-bold text-[#382719]">
          {ml.common.notFoundTitle}
        </h1>
        <p className="text-sm text-[#776653] leading-relaxed">
          {ml.common.notFoundText}
        </p>
        <div className="pt-2">
          <Link
            href="/ml"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-sm font-medium text-[#FFFDF7] transition-colors"
          >
            {ml.common.backHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
