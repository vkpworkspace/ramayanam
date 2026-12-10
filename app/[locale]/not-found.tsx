import Link from "next/link";
import { ml } from "@/data/translations/ml";

export default function LocaleNotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="font-en-heading text-sm uppercase tracking-[0.2em] text-[#B18A45]">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#382719]">
        {ml.common.notFoundTitle}
      </h1>
      <p className="text-sm sm:text-base text-[#776653]">
        {ml.common.notFoundText}
      </p>
      <div className="pt-2">
        <Link
          href="/ml"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#702E32] hover:bg-[#5A2327] text-sm font-medium text-[#FFFDF7] transition-colors"
        >
          {ml.common.backHome}
        </Link>
      </div>
    </div>
  );
}
