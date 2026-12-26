"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Home, LayoutGrid, ShoppingCart, User, X } from "lucide-react";

import { categories } from "@/src/components/categories/CategoryItems";
import { useCartActions } from "@/src/shared/hooks/useCart";

const groups = [
  { id: "beauty", name: "زیبایی و مراقبت" },
  { id: "shop", name: "فروشگاه" },
] as const;

const leftItems = [{ name: "خانه", href: "/", icon: Home }];

const rightItems = [
  { name: "سبد خرید", href: "/cart", icon: ShoppingCart },
  { name: "علاقه‌مندی", href: "/favorites", icon: Heart },
  { name: "پروفایل", href: "/profile", icon: User },
];

const itemClass =
  "relative flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[10px] font-medium transition";

export default function CustomBottomMenu() {
  const pathname = usePathname();
  const { itemCount } = useCartActions();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<(typeof groups)[number]["id"]>("beauty");

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const renderLink = ({ name, href, icon: Icon }: (typeof rightItems)[number]) => {
    const active =
      !open && (href === "/" ? pathname === "/" : pathname.startsWith(href));

    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        className={`${itemClass} ${active ? "text-pink-600" : "text-gray-500"}`}
      >
        <span className="relative">
          <Icon className="h-5 w-5" />
          {href === "/cart" && itemCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
              {itemCount > 99 ? "99+" : itemCount}
            </span>
          )}
        </span>
        {name}
      </Link>
    );
  };

  return (
    <>
      <div className="h-16 lg:hidden" />

      {open && (
        <div dir="rtl" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="بستن"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/30"
          />

          <div className="absolute inset-x-0 bottom-14 max-h-[75dvh] overflow-y-auto rounded-t-3xl bg-pink-50 px-4 pb-6 pt-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-black text-pink-900">دسته‌بندی‌ها</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label="بستن" className="p-1 text-pink-800">
                <X size={20} />
              </button>
            </div>

            <div className="mb-4 flex justify-center gap-2">
              {groups.map(({ id, name }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setGroup(id)}
                  aria-pressed={group === id}
                  className={`rounded-full px-4 py-2 text-xs font-bold ${
                    group === id ? "bg-pink-500 text-white" : "bg-white text-pink-900"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {categories
                .filter((category) => category.group === group)
                .map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?category=${encodeURIComponent(category.slug)}`}
                    onClick={() => setOpen(false)}
                    className="flex flex-col items-center gap-1.5 text-center text-[11px] font-bold leading-4 text-[#6b2d45]"
                  >
                    <span className="relative aspect-square w-full overflow-hidden rounded-full border-4 border-white bg-pink-100 shadow-sm">
                      <Image src={category.image} alt="" fill sizes="30vw" className="object-cover" />
                    </span>
                    {category.name}
                  </Link>
                ))}
            </div>

            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="mt-5 block rounded-full bg-white py-2.5 text-center text-sm font-bold text-pink-600"
            >
              دیدن همه محصولات
            </Link>
          </div>
        </div>
      )}

      <nav dir="rtl" className="fixed inset-x-0 bottom-0 z-50 border-t border-pink-100 bg-white/95 shadow-lg backdrop-blur-lg lg:hidden">
        <div className="flex items-center justify-around px-2 py-2">
          {leftItems.map(renderLink)}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className={`${itemClass} ${open ? "text-pink-600" : "text-gray-500"}`}
          >
            <LayoutGrid className="h-5 w-5" />
            دسته‌بندی
          </button>

          {rightItems.map(renderLink)}
        </div>
      </nav>
    </>
  );
}