import Image from "next/image";
import { Fragment, ReactNode } from "react";

const steps = [
  { src: "/images/item3.webp", label: "لوازم تحریر", title: "۱. شروع روز با یادداشت‌های قشنگ 🌸" },
  { src: "/images/item2.webp", label: "آرایشی و مراقبت پوستی", title: "۲. روتین زیبایی و خوددوستی 💄" },
  { src: "/images/item7.webp", label: "اکسسوری", title: "۳. اکسسوری و جزئیات کیوت 🎀" },
  { src: "/images/item4.webp", label: "عروسک و هدیه", title: "۴. حس خوب و دوست‌های بغلی 🧸" },
];

const whiteBorder =
  "filter-[drop-shadow(3px_0_0_white)_drop-shadow(-3px_0_0_white)_drop-shadow(0_3px_0_white)_drop-shadow(0_-3px_0_white)]";

const maskClass =
  "object-cover bg-white mask-[url(/images/hero1.webp)] mask-contain mask-center mask-no-repeat";

function Arrow({ toRight }: { toRight: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 60"
      className={`pointer-events-none -my-4 block w-full ${toRight ? "" : "-scale-x-100"}`}
      fill="none"
      stroke="#f472b6"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M115 8 C150 50 165 15 195 42" strokeDasharray="5 7" />
      <path d="M185 42 L196 43 L193 32" />
    </svg>
  );
}

export default function MobileHero({ main }: { main: ReactNode }) {
  return (
    <div className="mx-auto max-w-md md:hidden">
      <div className="group relative mx-auto aspect-square w-[92%]">{main}</div>

      <ol className="mt-2">
        {steps.map(({ src, label, title }, index) => {
          const imageLeft = index % 2 === 0;

          return (
            <Fragment key={src}>
              <li
                dir="ltr"
                className={`flex items-center gap-2 ${imageLeft ? "" : "flex-row-reverse"}`}
              >
                <div className="relative aspect-square w-[38%] shrink-0">
                  <div className={`relative size-full ${whiteBorder}`}>
                    <Image src={src} alt={label} fill sizes="40vw" className={maskClass} />
                  </div>
                  <span
                    dir="rtl"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white bg-pink-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md shadow-pink-300"
                  >
                    {label}
                  </span>
                </div>
                <p dir="rtl" className="flex-1 text-center text-[13px] font-black leading-6 text-[#6b2d45]">
                  {title}
                </p>
              </li>
              {index < steps.length - 1 && (
                <li aria-hidden>
                  <Arrow toRight={imageLeft} />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>

      <div dir="rtl" className="mt-3 flex flex-col items-center font-black text-[#6b2d45]">
        <Image
          src="/images/gift.webp"
          alt="جعبه‌ی کادو"
          width={70}
          height={70}
          className="h-auto w-16 animate-float"
        />
        <span className="mt-1 text-sm">پک رویاییت رو بساز ✨</span>
      </div>
    </div>
  );
}