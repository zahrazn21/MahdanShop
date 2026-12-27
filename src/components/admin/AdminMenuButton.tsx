"use client";

import { Menu } from "lucide-react";

export default function AdminMenuButton() {
  return (
    <button
      type="button"
      aria-label="باز کردن منو"
      onClick={() => window.dispatchEvent(new Event("open-admin-menu"))}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm lg:hidden"
    >
      <Menu size={22} />
    </button>
  );
}
