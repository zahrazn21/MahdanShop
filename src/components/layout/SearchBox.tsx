/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  Loader2,
} from "lucide-react";

import { useProducts } from "@/src/shared/hooks/useProducts";

const suggestions = ["آرایشی", "عروسک", "لوازم تحریر", "اکسسوری", "کیف"];

export default function SearchBox() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, [searchTerm]);


  const {
    data,
    isLoading,
    isFetching,
  } = useProducts({
    search:
      open && debouncedSearch.length >= 2
        ? debouncedSearch
        : undefined,
    page: 1,
    limit: 6,
  });
  const products = data?.products ?? [];

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setError("");
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setError("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setError("");

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };


  const handleSearchChange = (value: string) => {
    setSearchTerm(value);

    if (error) {
      setError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const value = searchTerm.trim();

    if (!value) {
      setError("لطفاً عبارت مورد نظر را وارد کنید");
      return;
    }

    if (value.length < 2) {
      setError("لطفاً حداقل ۲ کاراکتر وارد کنید");
      return;
    }

    setError("");
    setOpen(false);

    router.push(
      `/products?search=${encodeURIComponent(value)}`,
    );
  };
  const handleProductClick = () => {
    setOpen(false);
    setSearchTerm("");
    setDebouncedSearch("");
    setError("");
  };
  const handleClear = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    setError("");

    inputRef.current?.focus();
  };

  const showDropdown =
    open && searchTerm.trim().length >= 2;

  const showLoading =
    showDropdown && (isLoading || isFetching);

  const showEmpty =
    showDropdown &&
    !showLoading &&
    debouncedSearch.length >= 2 &&
    products.length === 0;

  const showValidationError =
    open && !!error;

  return (
    <div ref={containerRef} dir="rtl" className="relative mx-auto w-full max-w-xl">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 py-1 pl-1 pr-4 transition-colors focus-within:border-pink-400">
          <Search className="h-5 w-5 shrink-0 text-pink-600" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setOpen(true);
              handleSearchChange(e.target.value);
            }}
            placeholder="دنبال چه چیز کیوتی می‌گردی؟"
            aria-label="عبارت جستجو"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-pink-900 outline-none placeholder:text-pink-600"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="پاک کردن جستجو"
              className="rounded-full p-1.5 text-pink-300 hover:text-pink-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button type="submit" className="rounded-full bg-pink-500 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-pink-600">
            جستجو
          </button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-12 z-50 animate-menu-in rounded-3xl border-4 border-white bg-pink-50 px-2 pb-2 shadow-xl shadow-pink-300/40">
            {!showDropdown && (
            <div className="flex flex-wrap justify-center gap-1 pt-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    handleSearchChange(item);
                    setOpen(true);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full px-2.5 py-0.5 text-xs text-pink-700 transition bg-white hover:bg-pink-100"
                >
                  {item} ♡
                </button>
              ))}
            </div>
            )}

            {showValidationError && (
              <p role="alert" className="pt-2 text-center text-sm text-red-500">
                {error}
              </p>
            )}

            {showDropdown && !error && (
              <div className="mt-3 overflow-hidden rounded-3xl bg-white">
                {showLoading && (
                  <div className="flex items-center justify-center gap-2 px-5 py-6 text-sm text-pink-700">
                    <Loader2 className="h-4 w-4 animate-spin text-pink-500" />
                    <span>در حال جستجو...</span>
                  </div>
                )}

                {showEmpty && (
                  <div className="px-5 py-7 text-center">
                    <Search className="mx-auto mb-2 h-7 w-7 text-pink-300" />
                    <p className="text-sm font-semibold text-pink-900">
                      محصولی پیدا نشد
                    </p>
                    <p className="mt-1 text-xs text-pink-400">
                      عبارت دیگری را امتحان کنید
                    </p>
                  </div>
                )}

                {!showLoading && products.length > 0 && (
                  <>
                    <div className="grid max-h-80 grid-cols-1 gap-1 overflow-y-auto p-2">
                      {products.map((product: any) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.scope}/${product.category}/${product.slug}`}
                          onClick={handleProductClick}
                          className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-pink-50"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-pink-50">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {product.name}
                            </p>
                            {product.brand && (
                              <p className="mt-0.5 truncate text-xs text-gray-400">
                                {product.brand}
                              </p>
                            )}
                            <div className="mt-1 flex items-center gap-1">
                              <span className="text-xs font-bold text-pink-600">
                                {product.price?.toLocaleString()}
                              </span>
                              <span className="text-[10px] text-gray-400">
                                تومان
                              </span>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <button
                      type="submit"
                      className="w-full border-t border-pink-100 bg-pink-50/50 px-4 py-3 text-sm font-semibold text-pink-600 transition hover:bg-pink-100"
                    >
                      مشاهده همه نتایج برای «{searchTerm.trim()}»
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
}