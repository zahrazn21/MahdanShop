"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  PanelRightClose,
  PanelRightOpen,
  ReceiptText,
  Settings,
  ShoppingBag,
  Truck,
  Users,
  X,
} from "lucide-react";

const menuItems = [
  { title: "داشبورد", href: "/admin", icon: LayoutDashboard },
  { title: "محصولات", href: "/admin/products", icon: Package },
  { title: "دوره‌ها", href: "/admin/batches", icon: BookOpen },
  { title: "سفارش‌ها", href: "/admin/orders", icon: ShoppingBag },
  { title: "مرسوله‌ها", href: "/admin/shipments", icon: Truck },
  { title: "بدهی‌های ارسال و باربری", href: "/admin/shipping-debts", icon: ReceiptText },
  { title: "پرداخت‌ها", href: "/admin/payments", icon: CreditCard },
  { title: "کاربران", href: "/admin/users", icon: Users },
  { title: "نظرات", href: "/admin/reviews", icon: MessageSquare },
  { title: "تنظیمات", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const open = () => setMobileOpen(true);
    window.addEventListener("open-admin-menu", open);
    return () => window.removeEventListener("open-admin-menu", open);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const hideWhenCollapsed = collapsed ? "lg:hidden" : "";
  const centerWhenCollapsed = collapsed ? "lg:justify-center" : "";

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`fixed right-0 top-25 md:top-20 z-50 flex h-dvh w-72 max-w-[85vw] shrink-0 flex-col border-l border-gray-200 bg-white shadow-xl transition-all duration-300 lg:sticky lg:visible lg:translate-x-0 lg:shadow-sm ${
          mobileOpen ? "visible translate-x-0" : "invisible translate-x-full"
        } ${collapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        <div
          className={`flex h-18 shrink-0 items-center justify-between border-b border-gray-100 px-5 ${
            collapsed ? "lg:justify-center lg:px-3" : ""
          }`}
        >
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className={`flex min-w-0 items-center gap-3 ${hideWhenCollapsed}`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500 text-white">
              <ShoppingBag size={21} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-black text-gray-800">پنل مدیریت</p>
              <p className="mt-0.5 text-[11px] text-gray-400">مدیریت فروشگاه</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="بستن منو"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "باز کردن سایدبار" : "جمع کردن سایدبار"}
            className="hidden rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 lg:block"
          >
            {collapsed ? <PanelRightOpen size={19} /> : <PanelRightClose size={19} />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3 lg:p-4">
          <p className={`mb-3 px-3 text-[11px] font-bold text-gray-400 ${hideWhenCollapsed}`}>
            منوی مدیریت
          </p>

          {menuItems.map(({ title, href, icon: Icon }) => {
            const isActive =
              href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? title : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${centerWhenCollapsed} ${
                  isActive
                    ? "bg-pink-50 text-pink-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={19} className={`shrink-0 ${isActive ? "text-pink-500" : "text-gray-400"}`} />
                <span className={`truncate ${hideWhenCollapsed}`}>{title}</span>
                {isActive && (
                  <span className={`mr-auto h-2 w-2 shrink-0 rounded-full bg-pink-500 ${hideWhenCollapsed}`} />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-gray-100 p-3 lg:p-4">
          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? "خروج از حساب" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 ${centerWhenCollapsed}`}
          >
            <LogOut size={19} className="shrink-0" />
            <span className={`truncate ${hideWhenCollapsed}`}>خروج از حساب</span>
          </button>
        </div>
      </aside>
    </>
  );
}