/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useId, useState } from "react";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "./ProductCard";
import EmptyState from "../../shared/ui/EmptyState";
import { useProducts } from "@/src/shared/hooks/useProducts";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductsGridSkeleton from "../../shared/ui/ProductsGridSkeleton";
import { getCategoryName } from "../categories/CategoryItems";

type Props = {
  title?: string;

  scope?: "domestic" | "imported" | "all";

  category?: string;

  sortBy?: "newest" | "oldest" | "price-low" | "price-high" | "best-selling";

  minPrice?: string;

  maxPrice?: string;

  inStock?: boolean;

  onSale?: boolean;

  limit?: number;
};

export default function ProductSlider({
  title,
  scope = "all",
  category,
  sortBy = "newest",
  minPrice,
  maxPrice,
  inStock,
  onSale,
  limit = 10,
}: Props) {
  const sliderId = useId();

  const { data, isLoading, error } = useProducts({
    scope,
    category,
    sortBy,
    minPrice,
    maxPrice,
    inStock,
    onSale,
    limit,
    page: 1,
  });

  const products = data?.products ?? [];

  if (
    !isLoading &&
    !error &&
    sortBy === "best-selling" &&
    products.length < 4
  ) {
    return null;
  }

  const nextButton = `slider-next-${sliderId}`;
  const prevButton = `slider-prev-${sliderId}`;

  const buildFilterUrl = () => {
    const params = new URLSearchParams();

    if (scope && scope !== "all") {
      params.set("scope", scope);
    }

    if (category) {
      params.set("category", category);
    }

    if (sortBy && sortBy !== "newest") {
      params.set("sortBy", sortBy);
    }

    if (minPrice) {
      params.set("minPrice", minPrice);
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    }

    if (inStock) {
      params.set("inStock", "true");
    }

    if (onSale) {
      params.set("onSale", "true");
    }

    const query = params.toString();

    return query ? `/products?${query}` : "/products";
  };
  if (!isLoading && products.length === 0) {
    return null;
  }
  return (
    <div className="w-full md:px-3 " id="products-section">
      {title && (
        <div dir="rtl" className="mb-5 flex items-center justify-between px-3">
          <div className="flex items-center">
            <Image
              src="/images/love.webp"
              alt="test"
              width={60}
              height={60}
              className="w-10 h-auto rotate-6"
            />

            <h2 className="md:text-xl font-bold text-gray-800">{title}</h2>
          </div>

          <Link
            href={buildFilterUrl()}
            className="flex items-center text-(--color-pink-dark) text-[11px] sm:test-xl md:text-base font-bold"
          >
            مشاهده همه
            <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
          </Link>
        </div>
      )}
      {isLoading ? (
        <div className="container mx-auto sm:px-3 md:px-20">
          <ProductsGridSkeleton
            count={4}
            className="grid grid-cols-2 gap-4 md:grid-cols-4"
            itemClassName="max-md:nth-[n+3]:hidden"
          />
        </div>
      ) : error ? (
        <div
          dir="rtl"
          className="mx-3 rounded-2xl bg-red-50 px-5 py-10 text-center text-red-500"
        >
          خطا در دریافت محصولات
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          title="محصولی یافت نشد"
          message={
            category
              ? `محصولی در دسته ${getCategoryName(category)} وجود ندارد`
              : "محصولی برای نمایش وجود ندارد"
          }
          icon="🛍️"
          action={{
            label: "مشاهده همه محصولات",
            href: "/products",
          }}
        />
      ) : (
        <div className="relative container mx-auto sm:px-3 md:px-20 ">
          <button
            className={`${nextButton} absolute left-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow transition-all hover:bg-pink-50 md:flex disabled:opacity-30 disabled:cursor-default disabled:hover:bg-white`}
            aria-label="محصول بعدی"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            className={`${prevButton} absolute right-5 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow transition-all hover:bg-pink-50 md:flex disabled:opacity-30 disabled:cursor-default disabled:hover:bg-white`}
            aria-label="محصول قبلی"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <Swiper
            dir="rtl"
            modules={[Navigation]}
            navigation={{
              nextEl: `.${nextButton}`,
              prevEl: `.${prevButton}`,
            }}
            spaceBetween={12}
            slidesPerView={2.2}
            slidesOffsetBefore={12}
            slidesOffsetAfter={12}
            breakpoints={{
              480: {
                slidesPerView: 2.6,
              },

              640: {
                slidesPerView: 3.4,
              },

              768: {
                slidesPerView: 3,
                spaceBetween: 0,
                slidesOffsetBefore: 0,
                slidesOffsetAfter: 0,
              },

              1024: {
                slidesPerView: 4,
                spaceBetween: 0,
                slidesOffsetBefore: 0,
                slidesOffsetAfter: 0,
              },

              1280: {
                slidesPerView: 4,
                spaceBetween: 0,
                slidesOffsetBefore: 0,
                slidesOffsetAfter: 0,
              },
            }}
            className="category-swiper text-center disabled:opacity-40"
          >
            {products.map((item: any) => (
              <SwiperSlide
                key={item.id}
                className="z-40 overflow-visible! py-3 md:py-4 md:pl-3 md:pr-2"
              >
                <ProductCard productItems={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}
