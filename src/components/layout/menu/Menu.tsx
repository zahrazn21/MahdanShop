"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  Headphones,
  Home,
  LucideIcon,
  Package,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { categories } from "../../categories/CategoryItems";

export interface MenuItem {
  name: string;
  link?: string;
  icon: LucideIcon;
  type: "link" | "category";
}

export const menuItems: MenuItem[] = [
  { name: "خانه", link: "/", icon: Home, type: "link" },
  {
    name: "محصولات",
    link: "/products?sortBy=newest",
    icon: Sparkles,
    type: "link",
  },
  { name: "دسته‌بندی", icon: Package, type: "category" },
  { name: "درباره ما", link: "/about", icon: UsersRound, type: "link" },
  { name: "تماس با ما", link: "/contact", icon: Headphones, type: "link" },
];

const categoryGroups = [
  { id: "beauty", name: "زیبایی و مراقبت" },
  { id: "shop", name: "فروشگاه" },
] as const;

type GroupId = (typeof categoryGroups)[number]["id"];

const itemClass =
  "flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium text-pink-900 transition-colors hover:bg-pink-100 hover:text-pink-600";

export default function Menu() {
  return <DesktopMenu />;
}

function DesktopMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeGroup, setActiveGroup] = useState<GroupId>(categoryGroups[0].id);
  const categoryRef = useRef<HTMLLIElement>(null);

  const showMega = isOpen || isHovered;

  const closeMenu = () => {
    setIsOpen(false);
    setIsHovered(false);
  };

  useEffect(() => {
    if (!showMega) return;

    const handleClick = (e: MouseEvent) => {
      if (!categoryRef.current?.contains(e.target as Node)) closeMenu();
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [showMega]);

  return (
    <ul dir="rtl" className="hidden lg:flex items-center gap-1 xl:gap-2">
      {menuItems.map((item) =>
        item.type === "link" ? (
          <li key={item.name}>
            <Link href={item.link!} className={itemClass}>
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          </li>
        ) : (
          <li
            key={item.name}
            ref={categoryRef}
            onMouseEnter={() => {
              setIsHovered(true);
              setActiveGroup(categoryGroups[0].id);
            }}
            onMouseLeave={() => setIsHovered(false)}
          >
            <button
              onClick={() => setIsOpen((v) => !v)}
              className={itemClass}
              aria-expanded={showMega}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
              <ChevronDown
                className={`w-3 h-3 transition-transform ${showMega ? "rotate-180" : ""}`}
              />
            </button>

            {showMega && (
              <MegaMenu
                activeGroup={activeGroup}
                onGroupChange={setActiveGroup}
                onNavigate={closeMenu}
              />
            )}
          </li>
        ),
      )}
    </ul>
  );
}

function MegaMenu({
  activeGroup,
  onGroupChange,
  onNavigate,
}: {
  activeGroup: GroupId;
  onGroupChange: (id: GroupId) => void;
  onNavigate: () => void;
}) {
  const visibleCategories = categories.filter((c) => c.group === activeGroup);

  return (
    <div className="absolute right-0 top-full z-50 w-full animate-menu-in px-10">
      <div className="flex items-stretch gap-3 rounded-4xl border border-[#f0d6dc] bg-pink-50 p-3 shadow-xl shadow-pink-300/40">
        <PromoBanner
          href="/products?scope=imported"
          image="/images/Global Imports Banner.png"
          // title="محصولات وارداتی"
          bgPosition="bg-bottom"
          onNavigate={onNavigate}
        />

        <div className="min-w-0 flex-1">
          <div className="flex justify-center gap-2 py-1">
            {categoryGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => onGroupChange(group.id)}
                aria-pressed={activeGroup === group.id}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  activeGroup === group.id
                    ? "bg-pink-500 text-white shadow-md shadow-pink-300"
                    : "bg-white text-pink-900 hover:bg-pink-100"
                }`}
              >
                {group.name}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-5 flex max-w-lg flex-wrap justify-center gap-x-10 gap-y-4">
            {" "}
            {visibleCategories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.slug)}`}
                onClick={onNavigate}
                className="group flex w-28 flex-col items-center gap-2 text-center text-sm font-medium text-pink-900 hover:text-pink-600"
              >
                <div className="transition-[rotate] duration-300 filter-[drop-shadow(2px_0_0_white)_drop-shadow(-2px_0_0_white)_drop-shadow(0_2px_0_white)_drop-shadow(0_-2px_0_white)] group-hover:rotate-12">
                  <div className="grid size-28 place-items-center bg-pink-100 mask-[url(/images/hero1.webp)] mask-contain mask-center mask-no-repeat">
                    {" "}
                    <Image
                      src={category.image}
                      alt=""
                      width={160}
                      height={160}
                      className="size-24 scale-125 object-contain mix-blend-multiply"
                    />
                  </div>
                </div>
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <PromoBanner
          href="/products?scope=domestic"
          image="/images/Iranian Stock Delivery Scene.png"
          // title="موجود در ایران"
          bgPosition="bg-right"
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}

function PromoBanner({
  href,
  onNavigate,
  image,
  title,
  bgPosition,
}: {
  href: string;
  onNavigate: () => void;
  image: string;
  title?: string;
  bgPosition: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group relative block min-h-80 w-56 shrink-0 overflow-hidden rounded-3xl border-2 border-white bg-pink-200 xl:w-100"
    >
      <div
        className={`absolute inset-0 bg-cover ${bgPosition} transition-transform duration-500 group-hover:scale-105`}
        style={{ backgroundImage: `url('${image}')` }}
      />

      {title && (
        <div className="absolute inset-x-3 top-4 rounded-full bg-white/90 px-3 py-2 text-center text-sm font-bold text-pink-800 shadow-sm">
          {title}
        </div>
      )}

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-white bg-pink-500 px-6 py-1.5 text-sm font-bold text-white transition-colors group-hover:bg-pink-600">
        خرید
        <ChevronLeft className="size-4" />
      </div>
    </Link>
  );
}
