"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Handbag, Heart, Search, UserRound } from "lucide-react";

import Menu from "./menu/Menu";
import SearchBox from "./SearchBox";
import SearchBoxMobile from "./SearchBoxMobile";
import MobileSearchOverlay from "./MobileSearchOverlay";
import { NotificationDropdown } from "./NotificationDropdown";
import type { Notification } from "@/src/shared/types/notifications";
import { useCartActions } from "@/src/shared/hooks/useCart";

type User = {
  username?: string;
};

const iconButton =
  "relative flex h-11 w-11 items-center justify-center rounded-full transition duration-300 hover:bg-pink-100 hover:text-pink-500";

export default function Navbar() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const desktopNotificationRef = useRef<HTMLDivElement>(null);
  const mobileNotificationRef = useRef<HTMLDivElement>(null);
  const { itemCount } = useCartActions();

  useEffect(() => {
    if (!notificationOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      const clickedInsideDesktop =
        desktopNotificationRef.current?.contains(target);
      const clickedInsideMobile =
        mobileNotificationRef.current?.contains(target);

      if (!clickedInsideDesktop && !clickedInsideMobile) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationOpen]);
  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await fetch("/api/profile", {
          cache: "no-store",
        });

        if (!response.ok) {
          setUser(null);
          return;
        }

        const data = await response.json();
        setUser(data);
      } catch {
        setUser(null);
      }
    };

    loadUser();
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 20 : y > 90));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const loadNotifications = useCallback(async () => {
    if (!user) {
      return;
    }

    try {
      const response = await fetch("/api/notifications", {
        method: "GET",
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
        },
      });

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      setNotifications(data.notifications ?? []);
    } catch (error) {
      console.error("Notification load error:", error);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const timeout = window.setTimeout(() => {
      loadNotifications();
    }, 0);

    const interval = window.setInterval(() => {
      loadNotifications();
    }, 15000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadNotifications();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [user, loadNotifications]);

  const username = user?.username
    ? user.username.length > 7
      ? `${user.username.slice(0, 7)}...`
      : user.username
    : "";

  const openMobileSearch = () => setMobileSearchOpen(true);
  const closeMobileSearch = () => setMobileSearchOpen(false);

  const toggleNotifications = () => {
    setNotificationOpen((prev) => !prev);

    if (!notificationOpen) {
      loadNotifications();
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    try {
      const response = await fetch(
        `/api/notifications/${encodeURIComponent(notification.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
        },
      );

      if (response.ok) {
        setNotifications((current) =>
          current.filter((item) => item.id !== notification.id),
        );
      } else {
        await loadNotifications();
      }
    } catch (error) {
      console.error("Mark notification as read error:", error);
      await loadNotifications();
    }
  };

  const handleViewAllNotifications = async () => {
    const unreadNotifications = notifications;

    try {
      const results = await Promise.all(
        unreadNotifications.map((notification) =>
          fetch(`/api/notifications/${encodeURIComponent(notification.id)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
          }),
        ),
      );

      const failed = results.some((response) => !response.ok);

      if (failed) {
        await loadNotifications();
        return;
      }
      setNotifications([]);
      setNotificationOpen(false);
    } catch (error) {
      console.error("Mark all notifications as read error:", error);
      await loadNotifications();
    } finally {
      router.push("/profile/shipping-debts");
    }
  };
  const handleScroll = () => {
    setScrolled((prev) => (prev ? window.scrollY > 20 : window.scrollY > 90));
  };
  return (
    <div className="mb-5 w-full sticky top-0 z-50 md:mb-2  md:w-auto">
      <nav
        dir="rtl"
        className={`relative transition-all duration-300 ${
          scrolled
            ? "md:bg-white/80 md:shadow-md md:shadow-pink-200/50 md:backdrop-blur-md"
            : "md:bg-white"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 md:my-0 md:w-full md:gap-3 md:px-6 xl:gap-6 xl:px-10 `}
        >
          {" "}
          <Link
            href="/"
            className="hidden shrink-0 transition duration-300 hover:-rotate-6 md:block"
          >
            <Image
              src="/images/logo-girl2.webp"
              alt="Mahdan Shop"
              width={400}
              height={300}
              priority
              className={`h-20 w-auto transition-transform duration-300 ${scrolled ? "scale-75" : "scale-100"}`}
            />
          </Link>
          <div className="hidden shrink-0 lg:block">
            <Menu />
          </div>
          <div className="hidden min-w-0 flex-1 justify-end md:flex">
            <div className="w-full max-w-74">
              <SearchBox />
            </div>
          </div>
          <div className="relative w-full bg-white px-3 py-2 md:hidden">
            {" "}
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-1">
                <Image
                  src="/images/logo-girl2.webp"
                  alt=""
                  width={300}
                  height={400}
                  className="h-11 w-auto"
                />
                <span dir="ltr" className="text-sm font-black text-[#6b2d45]">
                  Mahdan Shop
                </span>
              </Link>

              <div dir="ltr" className="flex items-center text-pink-800">
                {/* <Link href="/profile" aria-label="حساب کاربری" className="p-2">
                  <UserRound size={20} />
                </Link>
                <Link
                  href="/favorites"
                  aria-label="علاقه‌مندی‌ها"
                  className="p-2"
                >
                  <Heart size={20} />
                </Link>
                <Link
                  href="/cart"
                  aria-label="سبد خرید"
                  className="relative p-2"
                >
                  <Handbag size={20} />
                  {itemCount > 0 && <CartBadge count={itemCount} />}
                </Link> */}
                <div ref={mobileNotificationRef} className="relative">
                  <button
                    type="button"
                    onClick={toggleNotifications}
                    aria-label="اعلان‌ها"
                    className="p-2"
                  >
                    <Bell size={20} />
                  </button>
                  {notificationOpen && (
                    <NotificationDropdown
                      notifications={notifications}
                      open={notificationOpen}
                      onClose={() => setNotificationOpen(false)}
                      onNotificationClick={handleNotificationClick}
                      onViewAll={handleViewAllNotifications}
                    />
                  )}
                </div>
                <button
                  type="button"
                  onClick={openMobileSearch}
                  aria-label="جستجو"
                  className="p-2"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 top-full h-4 bg-[radial-gradient(15px_100%_at_50%_0,white_96%,transparent_100%)] bg-repeat-x drop-shadow-[0_2px_1px_rgba(244,114,182,0.3)] transition-[background-size] duration-700 ease-in-out ${
                scrolled ? "bg-size-[29px_0px]" : "bg-size-[29px_16px]"
              }`}
            />
          </div>
          <div
            dir="ltr"
            className="hidden shrink-0 items-center gap-2 text-pink-800 md:flex"
          >
            <Link
              href="/profile"
              aria-label="حساب کاربری"
              className="flex h-11 items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-3 transition hover:border-pink-400"
            >
              <UserRound className="h-6 w-6" />
              {username && (
                <span className="text-sm font-bold">{username}</span>
              )}
            </Link>

            <Link
              href="/favorites"
              aria-label="علاقه‌مندی‌ها"
              className={iconButton}
            >
              <Heart className="h-6 w-6" />
            </Link>

            <Link
              href="/cart"
              className={iconButton}
              aria-label={`سبد خرید${itemCount > 0 ? `، ${itemCount} کالا` : ""}`}
            >
              <Handbag className="h-6 w-6" />

              {itemCount > 0 && <CartBadge count={itemCount} />}
            </Link>

            <div ref={desktopNotificationRef} className="relative">
              <button
                type="button"
                onClick={toggleNotifications}
                aria-label="اعلان‌ها"
                className={iconButton}
              >
                <Bell className="h-6 w-6" />

                {notifications.length > 0 && (
                  <NotificationBadge count={notifications.length} />
                )}
              </button>

              {notificationOpen && (
                <NotificationDropdown
                  notifications={notifications}
                  open={notificationOpen}
                  onClose={() => setNotificationOpen(false)}
                  onNotificationClick={handleNotificationClick}
                  onViewAll={handleViewAllNotifications}
                />
              )}
            </div>
          </div>
        </div>
        <div className="hidden md:block lg:hidden">
          <div className="relative mx-auto flex max-w-6xl justify-center px-4 py-1">
            <Menu />
          </div>
        </div>
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-full hidden h-6 bg-[radial-gradient(23px_100%_at_50%_0,white_96%,transparent_100%)] bg-repeat-x drop-shadow-[0_2px_1px_rgba(244,114,182,0.3)] transition-[background-size] duration-700 ease-in-out md:block ${
            scrolled ? "bg-size-[44px_0px]" : "bg-size-[44px_24px]"
          }`}
        />
      </nav>

      <MobileSearchOverlay
        open={mobileSearchOpen}
        onClose={closeMobileSearch}
      />
    </div>
  );
}

function NotificationBadge({
  count,
  mobile = false,
}: {
  count: number;
  mobile?: boolean;
}) {
  return (
    <span
      className={
        mobile
          ? "absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white"
          : "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
      }
    >
      {count > 9 ? "9+" : count}
    </span>
  );
}

function CartBadge({ count }: { count: number }) {
  return (
    <span
      className="
        absolute -right-2 -top-2
        flex h-5 min-w-5
        items-center justify-center
        rounded-full
        bg-red-500
        px-1
        text-[10px]
        font-bold
        text-white
      "
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
