"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, Search, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const STORAGE_KEY = "mahdan-search-history";

function readHistory(): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function MobileSearchOverlay({ open, onClose }: Props) {
  return open ? <SearchScreen onClose={onClose} /> : null;
}

function SearchScreen({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<string[]>(readHistory);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const saveHistory = (items: string[]) => {
    setHistory(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  };

  const search = (value: string) => {
    const term = value.trim();
    if (!term) return;

    saveHistory([term, ...history.filter((item) => item !== term)].slice(0, 8));
    onClose();
    router.push(`/products?search=${encodeURIComponent(term)}`);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    search(query);
  };

  return (
    <div dir="rtl" className="fixed inset-0 z-100 overflow-y-auto bg-white md:hidden">
      <div className="flex items-center gap-2 border-b border-pink-100 p-3">
        <button type="button" onClick={onClose} aria-label="بازگشت" className="p-2 text-pink-800">
          <ArrowRight size={22} />
        </button>

        <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2 rounded-full bg-pink-50 px-4 py-2.5">
          <Search size={18} className="shrink-0 text-pink-500" />
          <input
            autoFocus
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="دنبال چه چیز کیوتی می‌گردی؟"
            className="min-w-0 flex-1 bg-transparent text-base outline-none"
          />
        </form>
      </div>

      <div className="p-4">
        {history.length === 0 ? (
          <p className="mt-10 text-center text-sm text-gray-400">هنوز چیزی جستجو نکردی 🎀</p>
        ) : (
          <>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-800">جستجوهای اخیر</h2>
              <button type="button" onClick={() => saveHistory([])} className="text-xs text-pink-500">
                پاک کردن همه
              </button>
            </div>

            <ul>
              {history.map((item) => (
                <li key={item} className="flex items-center border-b border-pink-50">
                  <button type="button" onClick={() => search(item)} className="flex flex-1 items-center gap-3 py-3 text-right text-sm text-gray-700">
                    <Clock size={16} className="text-gray-400" />
                    {item}
                  </button>
                  <button
                    type="button"
                    onClick={() => saveHistory(history.filter((entry) => entry !== item))}
                    aria-label={`حذف ${item}`}
                    className="p-2 text-gray-400"
                  >
                    <X size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}