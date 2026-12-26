import Image from "next/image";
import Link from "next/link";
import { Category } from "./CategoryItems";

const colors: Record<
  Category["slug"],
  { card: string; circle: string; ring: string }
> = {
  cosmetics: {
    card: "bg-pink-100 border-pink-300",
    circle: "bg-pink-50",
    ring: "ring-pink-300",
  },
  "personal-care": {
    card: "bg-emerald-50 border-emerald-300",
    circle: "bg-emerald-50",
    ring: "ring-emerald-300",
  },
  fragrance: {
    card: "bg-violet-100 border-violet-300",
    circle: "bg-violet-50",
    ring: "ring-violet-300",
  },
  stationery: {
    card: "bg-sky-100 border-sky-300",
    circle: "bg-sky-50",
    ring: "ring-sky-300",
  },
  accessories: {
    card: "bg-amber-50 border-amber-300",
    circle: "bg-amber-50",
    ring: "ring-amber-300",
  },
  bags: {
    card: "bg-orange-100 border-orange-300",
    circle: "bg-orange-50",
    ring: "ring-orange-300",
  },
  lego: {
    card: "bg-yellow-100 border-yellow-300",
    circle: "bg-yellow-50",
    ring: "ring-yellow-300",
  },
  "cute-items": {
    card: "bg-fuchsia-100 border-fuchsia-300",
    circle: "bg-fuchsia-50",
    ring: "ring-fuchsia-300",
  },
};

export default function CategoryCard({ category }: { category: Category }) {
  const color = colors[category.slug];

  return (
    <Link
      href={`/products/${category.slug}`}
      className="group relative mx-auto block w-full max-w-48 pb-2 text-center transition duration-300 hover:-translate-y-1.5 motion-reduce:transform-none"
    >
      <div
        className={`absolute inset-x-0 bottom-0 top-[38%] rounded-2xl border shadow-[0_8px_18px_rgba(190,40,100,0.18)] transition-shadow duration-300 group-hover:shadow-[0_12px_24px_rgba(190,40,100,0.3)] md:rounded-3xl ${color.card}`}
      />
      <div
        className={`relative mx-auto aspect-square w-[86%] overflow-hidden rounded-full border-2 border-white  md:border-4 ${color.circle} `}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 28vw, 170px"
          className="scale-115 object-cover transition duration-500 group-hover:scale-125 group-hover:opacity-0"
        />
        <Image
          src={category.hoverImg}
          alt=""
          fill
          sizes="(max-width: 768px) 28vw, 170px"
          className="scale-115 object-cover opacity-0 transition duration-500 group-hover:scale-125 group-hover:opacity-100"
        />
      </div>

      <span className="relative mt-1 flex min-h-10 items-center justify-center px-1 text-[11px] font-extrabold leading-4 text-[#3d1a26] transition-colors group-hover:text-[#a3244f] sm:text-sm md:min-h-11 md:px-2 md:text-base">
        {" "}
        {category.name}
      </span>
    </Link>
  );
}
