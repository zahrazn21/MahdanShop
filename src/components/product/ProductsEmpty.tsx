import Link from "next/link";
import { SearchX, ArrowLeft } from "lucide-react";

import { getCategoryName } from "../categories/CategoryItems";

const scopeLabels = {
  all: "",
  imported: " وارداتی",
  domestic: " داخلی",
} as const;

export default function ProductsEmpty({
  scope,
  category,
}: {
  scope: keyof typeof scopeLabels;
  category?: string;
}) {
  const categoryText = category
    ? ` در دسته‌ی «${getCategoryName(category)}»`
    : "";

  return (
    <div
      dir="rtl"
      className="rounded-3xl border-2 border-dashed border-pink-200 bg-linear-to-br from-pink-50 to-rose-50 px-5 py-14 text-center"
    >
      <div className="mx-auto mb-4 flex h-20 w-20 animate-float items-center justify-center rounded-full bg-white shadow-md shadow-pink-100 motion-reduce:animate-none">
        <SearchX className="h-9 w-9 text-pink-400" />
      </div>

      <h3 className="text-lg font-bold text-gray-800">
        هنوز چیزی این‌جا نیست 🎀
      </h3>

      <p className="mt-2 text-sm leading-7 text-gray-500">
        فعلاً محصول{scopeLabels[scope]}ی{categoryText} پیدا نکردیم.
      </p>

      <Link
        href="/products"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-pink-500 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-pink-600 active:scale-95"
      >
        دیدن همه محصولات
        <ArrowLeft className="h-4 w-4" />
      </Link>
    </div>
  );
}