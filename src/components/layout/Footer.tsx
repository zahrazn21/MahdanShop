import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  LucideIcon,
  Mail,
  MessageCircle,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import TelegramIcon from "../ui/TelegramIcon";
const quickLinks = [
  { name: "همه محصولات", href: "/products" },
  { name: "جدیدترین‌ها", href: "/products?sortBy=newest" },
  { name: "لوازم آرایشی وارداتی", href: "/products/imported/cosmetics" },
  { name: "محصولات موجودی ایران", href: "/products/domestic/" },
  { name: "درباره ما", href: "/about" },
  { name: "تماس با ما", href: "/contact" },
];

const EMAIL = "mahdanshop@gmail.com";

const contactItems: {
  icon: LucideIcon;
  text: string;
  href?: string;
  ltr?: boolean;
}[] = [
  { icon: Phone, text: "09367237880", href: "tel:+989367237880", ltr: true },
  { icon: Mail, text: EMAIL, href: `mailto:${EMAIL}`, ltr: true },
  {
    icon: UserRound,
    text: "ادمین تلگرام: ‎@MahdanAdmin",
    href: "https://t.me/MahdanAdmin",
  },
  {
    icon: UserRound,
    text: "ادمین بله: ‎@MahdanAdmin",
    href: "https://ble.ir/MahdanAdmin",
  },
];

const socialLinks: {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
  external?: boolean;
}[] = [
  {
    icon: TelegramIcon,
    href: "https://t.me/mahdanshopp",
    label: "تلگرام",
    external: true,
  },
  {
    icon: MessageCircle,
    href: "https://ble.ir/mahdanshopp",
    label: "بله",
    external: true,
  },
  {
    icon: Instagram,
    href: "https://instagram.com/mahdanshop",
    label: "اینستاگرام",
    external: true,
  },
  { icon: Mail, href: `mailto:${EMAIL}`, label: "ایمیل" },
];

const cardClass =
  "rounded-3xl border-2 border-white bg-white/40 p-6 text-center shadow-sm shadow-pink-200/60 md:text-right";
const titleClass = "mb-4 text-lg font-black text-pink-700";

const currentYear = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
}).format(new Date());

export default function Footer() {
  return (
    <footer>
      <div
        aria-hidden
        className="pointer-events-none relative z-10 -mb-px h-6 bg-[radial-gradient(circle_at_50%_100%,white_23px,transparent_24px)] bg-size-[44px_24px] [background-repeat:round_no-repeat] drop-shadow-[0_-2px_2px_rgba(244,114,182,0.35)]"
      />

      <div
        dir="rtl"
        className="bg-white bg-[linear-gradient(to_bottom,white,transparent_7rem),url('/images/footer2.webp')] bg-cover bg-bottom bg-no-repeat px-4 pt-4"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3 mt-5">
          <div className={cardClass}>
            <div className="mb-3 flex justify-center md:justify-start">
              <Link href="/" aria-label="صفحه اصلی مهدان شاپ">
                <Image
                  src="/images/logo2.webp"
                  alt="لوگوی مهدان شاپ"
                  width={350}
                  height={350}
                  className="h-28 w-auto transition duration-300 hover:-rotate-6"
                />
              </Link>
            </div>

            <p className="mb-5 text-sm leading-7 text-pink-900">
              فروشگاه آنلاین لوازم آرایشی، لوازم تحریر و آیتم‌های فانتزی با
              بهترین کیفیت و قیمت.
            </p>

            <div className="flex justify-center gap-3 md:justify-start">
              {socialLinks.map(({ icon: Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-pink-500 text-white shadow-md shadow-pink-300 transition duration-300 hover:-translate-y-1 hover:bg-pink-600"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="لینک‌های سریع" className={cardClass}>
            <h3 className={titleClass}>لینک‌های سریع</h3>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map(({ name, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block rounded-full px-3 py-1.5 text-sm text-pink-900 transition hover:bg-pink-500 hover:text-white"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={cardClass}>
            <h3 className={titleClass}>اطلاعات تماس</h3>
            <ul className="space-y-3">
              {contactItems.map(({ icon: Icon, text, href, ltr }) => (
                <li
                  key={text}
                  className="flex items-center justify-center gap-3 text-sm text-pink-900 md:justify-start"
                >
                  <Icon className="size-8 shrink-0 rounded-full bg-pink-100 p-2 text-pink-500" />
                  {href ? (
                    <a
                      href={href}
                      dir={ltr ? "ltr" : undefined}
                      className="transition hover:text-pink-500"
                    >
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="py-4 text-center text-xs font-medium text-pink-700">
          © {currentYear} تمامی حقوق برای فروشگاه مهدان محفوظ است ♡
        </p>
      </div>
    </footer>
  );
}
