export type CategoryGroup = "beauty" | "shop";
export interface Category {
  id: string;
  name: string;
  image: string;
  hoverImg: string;
  slug:
    | "cosmetics"
    | "personal-care"
    | "fragrance"
    | "stationery"
    | "accessories"
    | "bags"
    | "lego"
    | "cute-items";
  group: CategoryGroup;
}

export function getCategoryName(category: string): string {
  const categoryNames: Record<string, string> = {
    cosmetics: "لوازم آرایشی",
    "personal-care": "مراقبت از پوست، مو و بدن",
    fragrance: "عطر و ادکلن",
    stationery: "لوازم تحریر",
    accessories: "اکسسوری",
    // clothing: "پوشاک",
    bags: "کیف و کوله پشتی",
    lego: "لگو",
    "cute-items": "آیتم‌های فانتزی",
  };
  return categoryNames[category] ?? category;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "لوازم آرایشی",
    image: "/images/categories/cosmetic.webp",
    hoverImg: "/images/categories/cosmetic2.webp",
    slug: "cosmetics",
    group: "beauty",
  },

  {
    id: "2",
    name: "مراقبت از پوست، مو و بدن",
    image: "/images/categories/skin-care.webp",
    hoverImg: "/images/categories/skin-care2.webp",
    slug: "personal-care",
    group: "beauty",
  },

  {
    id: "3",
    name: "عطر و ادکلن",
    image: "/images/categories/fragrance.webp",
    hoverImg: "/images/categories/fragrance2.webp",
    slug: "fragrance",
    group: "beauty",
  },
  {
    id: "6",
    name: "لوازم تحریر",
    image: "/images/categories/stationery.webp",
    hoverImg: "/images/categories/stationery2.webp",
    slug: "stationery",
    group: "shop",
  },

  {
    id: "7",
    name: "اکسسوری",
    image: "/images/categories/acc.webp",
    hoverImg: "/images/categories/acc2.webp",
    slug: "accessories",
    group: "shop",
  },

  // {
  //   id: "8",
  //   name: "پوشاک",
  //   image: "/images/categories/clothing.webp",
  //   hoverImg: "/images/categories/clothing2.webp",
  //   slug: "clothing",
  //   group: "shop",
  // },

  {
    id: "9",
    name: "کیف",
    image: "/images/categories/bag.webp",
    hoverImg: "/images/categories/bag2.webp",
    slug: "bags",
    group: "shop",
  },

  {
    id: "10",
    name: "لگو",
    image: "/images/categories/lego.webp",
    hoverImg: "/images/categories/lego2.webp",
    slug: "lego",
    group: "shop",
  },

  {
    id: "11",
    name: "آیتم‌های فانتزی",
    image: "/images/categories/cute.webp",
    hoverImg: "/images/categories/cute2.webp",
    slug: "cute-items",
    group: "shop",
  },
];
